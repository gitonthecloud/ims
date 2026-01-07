from fastapi import FastAPI, Depends, Request, HTTPException
from starlette import status
from sqlalchemy.orm import Session
import model, schema
from db import engine, Base, get_db
from fastapi.middleware.cors import CORSMiddleware
from jwt_oauth import create_access_token2, verify_token
import os, json, bcrypt
from fastapi.responses import JSONResponse


# Create tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Inventory Management System")

# Define allowed origins
origins = [
"http://localhost",
"http://localhost:3000", # origin of front-end
]

# Add CORS middleware
app.add_middleware(
CORSMiddleware,
allow_origins=origins, # List of allowed origins
allow_credentials=True, # Allow cookies and credentials
allow_methods=["*"], # Allow all HTTP methods
allow_headers=["*"], # Allow all headers
)

def hash(plain_text_password: str) -> str:
    # Convert password to bytes
    password_bytes = plain_text_password.encode('utf-8')

    # Generate salt
    salt = bcrypt.gensalt()

    # Create hash
    hashed_password = bcrypt.hashpw(password_bytes, salt)

    return hashed_password.decode('utf-8')

@app.post('/register')
async def register(request: Request, db: Session = Depends(get_db)):
    raw_body = await request.body()
    body = json.loads(raw_body.decode('utf-8'))
    username = body.get('name', None),
    email = body.get('email', None),
    password = body.get('password', None)

    db_user = model.User(
        name=username,
        email=email,
        password=hash(password)
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)

    resp = JSONResponse(
        status_code=200,
        content={"message": "registration success"}
    )

    return resp


@app.post('/login')
async def login(request: Request, db: Session = Depends(get_db)):
    raw_body = await request.body()
    body = json.loads(raw_body.decode('utf-8'))
    usernm = body.get('email', '')
    passwd = body.get('password', '').encode('utf-8') # bcrypt needs encoded input to work

    # Logical AND conditions must be specified as comma-separated lists here
    user_rec = db.query(model.User).filter(model.User.email == usernm).first()
    if not user_rec:
        raise HTTPException(status_code=404, detail="User not found")
    
    user_model = schema.UserBase.model_validate(user_rec.__dict__)
    user = user_model.model_dump()

    stored_hash_password = user['password'].encode('utf-8') # bcrypt needs encoded input
    is_valid = bcrypt.checkpw(passwd, stored_hash_password)

    if user and is_valid:
        # Generate the JWT token
        access_token = create_access_token2()
        resp = JSONResponse(
            status_code=200,
            content={"message": "login success",
                     "name": user['name'],
                     "role": user['role'],
                     "email": user['email'],
                     "access_token": access_token,
                     "token_type": "bearer"
                     })

        return resp
    else:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid login credentials"
        )
    

@app.post('/login2')
async def login2(request: Request):
    raw_body = await request.body()
    body = json.loads(raw_body.decode('utf-8'))
    usernm = body.get('email', None)
    passwd = body.get('password', None)

    # Use env var for testing for now
    USERNAME = os.getenv('USERNAME', '')
    PASSWORD = os.getenv('PASSWORD', '')

    if usernm == USERNAME and passwd == PASSWORD:
        # Generate the JWT token
        access_token = create_access_token2()
        resp = JSONResponse(
            status_code=200,
            content={"message": "login success",
                     "access_token": access_token,
                     "token_type": "bearer"
                     })
                
        # Set secure=False for local testing
        # resp.set_cookie('at', access_token.get('acctok',''),
        #                 expires=access_token.get('expiry'),
        #                 secure=False, httponly=True, samesite='none')
        return resp
    else:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid login credentials"
        )


# ------------
# Product APIs

@app.post("/products/", response_model=schema.ProductOut, dependencies=[Depends(verify_token)])
def create_product(prod: schema.ProductCreate, db: Session = Depends(get_db)):
    db_prod = model.Product(**prod.model_dump())
    db.add(db_prod)
    db.commit()
    db.refresh(db_prod)
    return db_prod

@app.get("/products/", response_model=list[schema.ProductOut], dependencies=[Depends(verify_token)])
def read_products(db: Session = Depends(get_db)):
    return db.query(model.Product).all()

@app.get("/products/{prod_id}", response_model=schema.ProductOut, dependencies=[Depends(verify_token)])
def read_product(prod_id: int, db: Session = Depends(get_db)):
    item = db.query(model.Product).filter(model.Product.id == prod_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Item not found")
    return item

@app.put("/products/{prod_id}", response_model=schema.ProductOut, dependencies=[Depends(verify_token)])
def update_product(prod_id: int, item: schema.ProductUpdate, db: Session = Depends(get_db)):
    db_item = db.query(model.Product).filter(model.Product.id == prod_id).first()
    if not db_item:
        raise HTTPException(status_code=404, detail="Item not found")
    for key, value in item.dict(exclude_unset=True).items():
        setattr(db_item, key, value)
    db.commit()
    db.refresh(db_item)
    return db_item

@app.delete("/products/{prod_id}", dependencies=[Depends(verify_token)])
def delete_product(prod_id: int, db: Session = Depends(get_db)):
    db_item = db.query(model.Product).filter(model.Product.id == prod_id).first()
    if not db_item:
        raise HTTPException(status_code=404, detail="Item not found")
    db.delete(db_item)
    db.commit()
    return {"message": "Item deleted successfully"}

# ------------
# User APIs

@app.post("/users/", response_model=schema.UserOut, dependencies=[Depends(verify_token)])
def create_user(user: schema.UserCreate, db: Session = Depends(get_db)):
    db_user = model.User(**user.model_dump())
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user

@app.get("/users/", response_model=list[schema.UserOut], dependencies=[Depends(verify_token)])
def read_users(db: Session = Depends(get_db)):
    return db.query(model.User).all()

@app.get("/users/{user_id}", response_model=schema.UserOut, dependencies=[Depends(verify_token)])
def read_user(user_id: int, db: Session = Depends(get_db)):
    user = db.query(model.User).filter(model.User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return user