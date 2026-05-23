from __future__ import annotations

from sqlalchemy import or_
from sqlalchemy.orm import Session

from app.models.employee import Employee
from app.schemas.employee import EmployeeCreate, EmployeeUpdate


class EmployeeRepository:
    def __init__(self, db: Session):
        self.db = db

    def list(
        self,
        *,
        search: str | None = None,
        department: str | None = None,
        status: str | None = None,
        skip: int = 0,
        limit: int = 25,
    ) -> tuple[list[Employee], int]:
        query = self.db.query(Employee)
        if search:
            pattern = f"%{search}%"
            query = query.filter(
                or_(
                    Employee.first_name.ilike(pattern),
                    Employee.last_name.ilike(pattern),
                    Employee.email.ilike(pattern),
                    Employee.role.ilike(pattern),
                )
            )
        if department:
            query = query.filter(Employee.department == department)
        if status:
            query = query.filter(Employee.status == status)

        total = query.count()
        employees = query.order_by(Employee.created_at.desc()).offset(skip).limit(limit).all()
        return employees, total

    def get(self, employee_id: int) -> Employee | None:
        return self.db.get(Employee, employee_id)

    def get_by_email(self, email: str) -> Employee | None:
        return self.db.query(Employee).filter(Employee.email == email.lower()).first()

    def create(self, payload: EmployeeCreate) -> Employee:
        employee = Employee(**payload.model_dump())
        employee.email = employee.email.lower()
        self.db.add(employee)
        self.db.commit()
        self.db.refresh(employee)
        return employee

    def update(self, employee: Employee, payload: EmployeeUpdate) -> Employee:
        for field, value in payload.model_dump(exclude_unset=True).items():
            if field == "email" and value is not None:
                value = value.lower()
            setattr(employee, field, value)
        self.db.commit()
        self.db.refresh(employee)
        return employee

    def delete(self, employee: Employee) -> None:
        self.db.delete(employee)
        self.db.commit()
