import json
import jwt
from datetime import datetime, timedelta, timezone
from fastapi import HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from typing import Optional
from fastapi import Depends, Cookie


SECRET_KEY = 'hard^(#to#)%(gues$tk*y'
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 30
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="token")



def create_access_token(expires_delta: Optional[timedelta] = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)):
    # Using time to create an unique token string, alternatively, could use other
    # parameters that have uniqueness
    payload = {'payload': datetime.now().strftime('%Y%m%d')}

    if expires_delta:
        # expire = int((datetime.utcnow() + expires_delta).timestamp())
        expire = datetime.utcnow() + expires_delta
    else:
        # expire = int((datetime.utcnow() + timedelta(minutes=15)).timestamp())
        expire = datetime.utcnow() + timedelta(minutes=15)
    
    # Attach timezone info and convert to string format
    expire_str = expire.replace(tzinfo=timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")

    encoded_jwt = jwt.encode(payload, SECRET_KEY, algorithm=ALGORITHM)
    return {'acctok': encoded_jwt, 'expiry': expire_str }

# def verify_token(token: str = Depends(oauth2_scheme)):
def verify_token(token: str = Cookie(alias='at')):
    if not token:
        raise HTTPException(status_code=401, detail="Cookie missing or expired (browser-side)")

    try:
        print('verify_token:', token)
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        return payload
    except jwt.DecodeError as err:
        print(type(err), str(err))
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid token")
    except jwt.ExpiredSignatureError as err:
        print(type(err), str(err))
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Token expired")
    except jwt.PyJWTError as err:
        print(type(err), str(err))
        raise HTTPException(
           status_code=status.HTTP_401_UNAUTHORIZED,
           detail="Invalid token",
       )
    

def verify_token2(token: str = Cookie('token')):
    if not token:
        raise HTTPException(status_code=401, detail="Cookie missing or expired (browser-side)")

    try:
        print('verify_token:', token)
        data = json.loads(token)
        expiry_time = datetime.strptime(data.get('expiry'), "%Y-%m-%dT%H:%M:%SZ")

        if datetime.utcnow() > expiry_time:
            raise HTTPException(status_code=401, detail="Cookie expired (server-side check)")

        payload = jwt.decode(data.get('acctok'), SECRET_KEY, algorithms=[ALGORITHM])
        return payload
    
    except (ValueError, KeyError):
        raise HTTPException(status_code=400, detail="Invalid cookie format")
    except jwt.ExpiredSignatureError as err:
        print(type(err), str(err))
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Token expired")
    except jwt.PyJWTError as err:
        print(type(err), str(err))
        raise HTTPException(
           status_code=status.HTTP_401_UNAUTHORIZED,
           detail="Invalid token",
       )