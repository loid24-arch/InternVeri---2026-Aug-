from pydantic import BaseModel

""" 
WHAT WE WILL GET : - 
"""

class UserCreate(BaseModel):
    name: str
    email : str
    password : str
    role : str

""" 
WHAT WE WILL SEND BACK : - 
"""

class UserResponse(BaseModel):

    id : int
    name: str
    email: str
    role: str

    class Config:
        from_attribute = True

