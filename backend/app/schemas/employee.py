from __future__ import annotations

from datetime import date, datetime
from decimal import Decimal
from typing import List, Literal, Optional

from pydantic import BaseModel, EmailStr, Field

EmployeeStatus = Literal["active", "inactive", "on_leave"]


class EmployeeBase(BaseModel):
    first_name: str = Field(min_length=1, max_length=100)
    last_name: str = Field(min_length=1, max_length=100)
    email: EmailStr
    department: str = Field(min_length=1, max_length=120)
    role: str = Field(min_length=1, max_length=120)
    salary: Decimal = Field(gt=0, max_digits=12, decimal_places=2)
    hire_date: date
    status: EmployeeStatus = "active"


class EmployeeCreate(EmployeeBase):
    pass


class EmployeeUpdate(BaseModel):
    first_name: Optional[str] = Field(default=None, min_length=1, max_length=100)
    last_name: Optional[str] = Field(default=None, min_length=1, max_length=100)
    email: Optional[EmailStr] = None
    department: Optional[str] = Field(default=None, min_length=1, max_length=120)
    role: Optional[str] = Field(default=None, min_length=1, max_length=120)
    salary: Optional[Decimal] = Field(default=None, gt=0, max_digits=12, decimal_places=2)
    hire_date: Optional[date] = None
    status: Optional[EmployeeStatus] = None


class EmployeeRead(EmployeeBase):
    id: int
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}


class EmployeeList(BaseModel):
    items: List[EmployeeRead]
    total: int
