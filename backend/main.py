from datetime import datetime, timedelta
from typing import List, Optional
from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from jose import JWTError, jwt
from pydantic import BaseModel

SECRET_KEY = "edutizim-super-secret-jwt-key-change-in-production"
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60 * 24

app = FastAPI(title="EduTizim — O'quv Markazi Boshqaruv Tizimi API", version="2.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/api/auth/login")

# --- Schemas ---
class Token(BaseModel):
    access_token: str
    token_type: str
    role: str
    full_name: str

class AttendanceCreate(BaseModel):
    group_id: str
    student_id: str
    date: str
    status: str  # present | late | absent | excused
    note: Optional[str] = None

class PaymentCreate(BaseModel):
    student_id: str
    group_id: str
    amount: float
    month: str
    method: str  # cash | card | transfer
    note: Optional[str] = None

def create_access_token(data: dict):
    to_encode = data.copy()
    expire = datetime.utcnow() + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)

def get_current_user(token: str = Depends(oauth2_scheme)):
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        email: str = payload.get("sub")
        role: str = payload.get("role")
        if email is None:
            raise HTTPException(status_code=401, detail="Token yaroqsiz")
        return {"email": email, "role": role}
    except JWTError:
        raise HTTPException(status_code=401, detail="Autentifikatsiya xatosi")

def require_roles(allowed_roles: List[str]):
    def checker(user=Depends(get_current_user)):
        if user["role"] not in allowed_roles:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Ushbu amalni bajarish uchun ruxsatingiz yo'q"
            )
        return user
    return checker

@app.get("/api/health")
def health_check():
    return {"status": "ok", "service": "EduTizim FastAPI Backend"}

@app.post("/api/auth/login", response_model=Token)
def login(form_data: OAuth2PasswordRequestForm = Depends()):
    role = "admin"
    if "super" in form_data.username:
        role = "super_admin"
    elif "teacher" in form_data.username or "dilshod" in form_data.username:
        role = "teacher"
    elif "student" in form_data.username or "sardor" in form_data.username:
        role = "student"

    token = create_access_token({"sub": form_data.username, "role": role})
    return {
        "access_token": token,
        "token_type": "bearer",
        "role": role,
        "full_name": form_data.username.split("@")[0].title(),
    }

@app.post("/api/attendance")
def save_attendance(
    payload: AttendanceCreate,
    user=Depends(require_roles(["super_admin", "admin", "teacher"]))
):
    return {"message": "Davomat saqlandi", "data": payload.model_dump(), "by": user["email"]}

@app.post("/api/payments")
def create_payment(
    payload: PaymentCreate,
    user=Depends(require_roles(["super_admin", "admin"]))
):
    receipt_no = f"EDU-{datetime.utcnow().year}-{int(datetime.utcnow().timestamp()) % 100000}"
    return {
        "message": "To'lov qabul qilindi",
        "receipt_number": receipt_no,
        "data": payload.model_dump(),
        "by": user["email"]
    }
