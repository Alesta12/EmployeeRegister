import { type Employee, type InsertEmployee } from "@shared/schema";
import { randomUUID } from "crypto";

// Interface for storage operations
export interface IStorage {
  getEmployee(id: string): Promise<Employee | undefined>;
  getEmployeeByEmail(email: string): Promise<Employee | undefined>;
  createEmployee(employee: InsertEmployee): Promise<Employee>;
  updateEmployeeVerification(email: string, isVerified: boolean): Promise<Employee | undefined>;
}

export class MemStorage implements IStorage {
  private employees: Map<string, Employee>;

  constructor() {
    this.employees = new Map();
  }

  async getEmployee(id: string): Promise<Employee | undefined> {
    return this.employees.get(id);
  }

  async getEmployeeByEmail(email: string): Promise<Employee | undefined> {
    return Array.from(this.employees.values()).find(
      (employee) => employee.email === email,
    );
  }

  async createEmployee(insertEmployee: InsertEmployee): Promise<Employee> {
    const id = randomUUID();
    const employee: Employee = { 
      ...insertEmployee, 
      id,
      isVerified: "false",
      createdAt: new Date(),
    };
    this.employees.set(id, employee);
    return employee;
  }

  async updateEmployeeVerification(email: string, isVerified: boolean): Promise<Employee | undefined> {
    const employee = await this.getEmployeeByEmail(email);
    if (employee) {
      employee.isVerified = isVerified.toString();
      this.employees.set(employee.id, employee);
      return employee;
    }
    return undefined;
  }
}

export const storage = new MemStorage();
