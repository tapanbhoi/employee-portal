from __future__ import annotations

from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from app.repositories.employee_repository import EmployeeRepository
from app.schemas.employee import EmployeeCreate, EmployeeList, EmployeeUpdate


class EmployeeService:
    def __init__(self, db: Session):
        self.employees = EmployeeRepository(db)

    def list(self, **filters) -> EmployeeList:
        items, total = self.employees.list(**filters)
        return EmployeeList(items=items, total=total)

    def get(self, employee_id: int):
        employee = self.employees.get(employee_id)
        if not employee:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Employee not found")
        return employee

    def create(self, payload: EmployeeCreate):
        if self.employees.get_by_email(payload.email):
            raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="Employee email already exists")
        return self.employees.create(payload)

    def update(self, employee_id: int, payload: EmployeeUpdate):
        employee = self.get(employee_id)
        if payload.email:
            existing = self.employees.get_by_email(payload.email)
            if existing and existing.id != employee_id:
                raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="Employee email already exists")
        return self.employees.update(employee, payload)

    def delete(self, employee_id: int) -> None:
        employee = self.get(employee_id)
        self.employees.delete(employee)
