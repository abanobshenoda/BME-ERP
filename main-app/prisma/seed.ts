import {
  PrismaClient,
  SalaryComponentType,
  UnitCategory,
} from "@prisma/client";
import { hash } from "bcryptjs";

const prisma = new PrismaClient();

const modules = [
  "users",
  "roles",
  "branches",
  "departments",
  "warehouses",
  "uoms",
  "tax",
  "inventory",
  "products",
  "procurement",
  "sales",
  "manufacturing",
  "quality",
  "accounting",
  "hr",
  "reports",
  "settings",
  "dashboard",
  "tasks",
  "customers",
  "suppliers",
];
const actions = ["create", "read", "update", "delete", "approve", "export"];

const roles = [
  {
    code: "super_admin",
    name: "Super Administrator",
    description: "Full system access",
  },
  {
    code: "admin",
    name: "Administrator",
    description: "System administration access",
  },
  {
    code: "branch_manager",
    name: "Branch Manager",
    description: "Branch operations access",
  },
  {
    code: "finance_manager",
    name: "Finance Manager",
    description: "Accounting and finance access",
  },
  {
    code: "warehouse_manager",
    name: "Warehouse Manager",
    description: "Warehouse and inventory access",
  },
  {
    code: "production_manager",
    name: "Production Manager",
    description: "Manufacturing operations access",
  },
  {
    code: "quality_manager",
    name: "Quality Manager",
    description: "Quality operations access",
  },
  {
    code: "sales_manager",
    name: "Sales Manager",
    description: "Sales operations access",
  },
  {
    code: "hr_manager",
    name: "HR Manager",
    description: "Human resources access",
  },
  {
    code: "employee",
    name: "Employee",
    description: "Standard employee access",
  },
  {
    code: "read_only",
    name: "Read Only",
    description: "Read-only access to business data",
  },
];

const roleModules: Record<string, string[]> = {
  branch_manager: [
    "branches",
    "departments",
    "warehouses",
    "users",
    "inventory",
    "sales",
    "procurement",
    "reports",
  ],
  finance_manager: ["accounting", "sales", "procurement", "reports"],
  warehouse_manager: ["warehouses", "inventory", "procurement", "products"],
  production_manager: ["manufacturing", "quality", "inventory", "products"],
  quality_manager: ["quality", "manufacturing", "products"],
  sales_manager: ["sales", "customers", "reports"],
  hr_manager: ["hr", "users", "reports"],
  employee: ["dashboard", "tasks", "users"],
  read_only: modules,
};

const governorates = [
  ["CAIRO", "Cairo", "القاهرة"],
  ["ALEXANDRIA", "Alexandria", "الإسكندرية"],
  ["PORT_SAID", "Port Said", "بورسعيد"],
  ["SUEZ", "Suez", "السويس"],
  ["DAMIETTA", "Damietta", "دمياط"],
  ["DAKAHLIA", "Dakahlia", "الدقهلية"],
  ["SHARQIA", "Sharqia", "الشرقية"],
  ["QALYUBIA", "Qalyubia", "القليوبية"],
  ["KAFR_EL_SHEIKH", "Kafr El Sheikh", "كفر الشيخ"],
  ["GHARBIA", "Gharbia", "الغربية"],
  ["MENOUFIA", "Menoufia", "المنوفية"],
  ["BEHEIRA", "Beheira", "البحيرة"],
  ["ISMAILIA", "Ismailia", "الإسماعيلية"],
  ["GIZA", "Giza", "الجيزة"],
  ["BENI_SUEF", "Beni Suef", "بني سويف"],
  ["FAYOUM", "Fayoum", "الفيوم"],
  ["MINYA", "Minya", "المنيا"],
  ["ASSIUT", "Assiut", "أسيوط"],
  ["SOHAG", "Sohag", "سوهاج"],
  ["QENA", "Qena", "قنا"],
  ["ASWAN", "Aswan", "أسوان"],
  ["LUXOR", "Luxor", "الأقصر"],
  ["RED_SEA", "Red Sea", "البحر الأحمر"],
  ["NEW_VALLEY", "New Valley", "الوادي الجديد"],
  ["MATROUH", "Matrouh", "مطروح"],
  ["NORTH_SINAI", "North Sinai", "شمال سيناء"],
  ["SOUTH_SINAI", "South Sinai", "جنوب سيناء"],
] as const;

async function seed() {
  const adminEmail = process.env.SEED_ADMIN_EMAIL?.trim().toLowerCase();
  const adminPassword = process.env.SEED_ADMIN_PASSWORD;
  if (!adminEmail || !adminPassword || adminPassword.length < 12) {
    throw new Error(
      "Set SEED_ADMIN_EMAIL and a SEED_ADMIN_PASSWORD of at least 12 characters before seeding.",
    );
  }

  const branch = await prisma.branch.upsert({
    where: { code: "CAI-MAIN" },
    create: { code: "CAI-MAIN", name: "Cairo Main Branch", isDefault: true },
    update: {
      name: "Cairo Main Branch",
      isDefault: true,
      isActive: true,
      deletedAt: null,
    },
  });

  await prisma.department.upsert({
    where: { branchId_code: { branchId: branch.id, code: "ADMIN" } },
    create: { branchId: branch.id, code: "ADMIN", name: "Administration" },
    update: { name: "Administration", isActive: true, deletedAt: null },
  });
  await prisma.warehouse.upsert({
    where: { branchId_code: { branchId: branch.id, code: "MAIN" } },
    create: {
      branchId: branch.id,
      code: "MAIN",
      name: "Main Warehouse",
      location: "Cairo",
    },
    update: {
      name: "Main Warehouse",
      location: "Cairo",
      isActive: true,
      deletedAt: null,
    },
  });

  const user = await prisma.user.upsert({
    where: { email: adminEmail },
    create: {
      email: adminEmail,
      passwordHash: await hash(adminPassword, 12),
      firstName: "System",
      lastName: "Administrator",
    },
    update: { isActive: true, deletedAt: null },
  });

  const permissionRows: Array<{
    code: string;
    module: string;
    resource: string;
    action: string;
    description: string;
  }> = [];
  for (const module of modules) {
    for (const action of actions) {
      permissionRows.push({
        code: `${module}:${module}:${action}`,
        module,
        resource: module,
        action,
        description: `${action[0]?.toUpperCase()}${action.slice(1)} ${module}`,
      });
    }
  }

  const permissionIds = new Map<string, string>();
  for (const permission of permissionRows) {
    const saved = await prisma.permission.upsert({
      where: { code: permission.code },
      create: permission,
      update: { ...permission, deletedAt: null },
    });
    permissionIds.set(saved.code, saved.id);
  }

  const roleIds = new Map<string, string>();
  for (const role of roles) {
    const saved = await prisma.role.upsert({
      where: { code: role.code },
      create: { ...role, isSystem: true },
      update: { ...role, isSystem: true, deletedAt: null },
    });
    roleIds.set(saved.code, saved.id);
  }

  for (const role of roles) {
    const roleId = roleIds.get(role.code);
    if (!roleId) {
      throw new Error(`Seed role was not created: ${role.code}`);
    }
    const isFullAccess = role.code === "super_admin" || role.code === "admin";
    const permittedModules = isFullAccess
      ? modules
      : (roleModules[role.code] ?? []);
    const permissionCodes = permissionRows
      .filter((permission) => permittedModules.includes(permission.module))
      .filter((permission) => {
        if (
          isFullAccess ||
          (role.code !== "read_only" && role.code !== "employee")
        ) {
          return true;
        }
        return permission.action === "read";
      })
      .map((permission) => permission.code);

    for (const code of permissionCodes) {
      const permissionId = permissionIds.get(code);
      if (!permissionId) {
        throw new Error(`Seed permission was not created: ${code}`);
      }
      await prisma.rolePermission.upsert({
        where: { roleId_permissionId: { roleId, permissionId } },
        create: { roleId, permissionId },
        update: { deletedAt: null },
      });
    }
  }

  const superAdminRoleId = roleIds.get("super_admin");
  if (!superAdminRoleId) {
    throw new Error("Seed role was not created: super_admin");
  }
  await prisma.userRole.upsert({
    where: { userId_roleId: { userId: user.id, roleId: superAdminRoleId } },
    create: { userId: user.id, roleId: superAdminRoleId },
    update: { deletedAt: null },
  });
  await prisma.userBranch.upsert({
    where: { userId_branchId: { userId: user.id, branchId: branch.id } },
    create: { userId: user.id, branchId: branch.id, isDefault: true },
    update: { isDefault: true, deletedAt: null },
  });

  const uoms = [
    { code: "KG", name: "Kilogram", symbol: "kg", category: UnitCategory.MASS },
    { code: "G", name: "Gram", symbol: "g", category: UnitCategory.MASS },
    { code: "L", name: "Liter", symbol: "L", category: UnitCategory.VOLUME },
    {
      code: "ML",
      name: "Milliliter",
      symbol: "mL",
      category: UnitCategory.VOLUME,
    },
    { code: "PCS", name: "Piece", symbol: "pc", category: UnitCategory.COUNT },
    { code: "BOX", name: "Box", symbol: "box", category: UnitCategory.COUNT },
    {
      code: "PALLET",
      name: "Pallet",
      symbol: "pallet",
      category: UnitCategory.COUNT,
    },
    { code: "M", name: "Meter", symbol: "m", category: UnitCategory.LENGTH },
    {
      code: "M2",
      name: "Square Meter",
      symbol: "m²",
      category: UnitCategory.AREA,
    },
    {
      code: "M3",
      name: "Cubic Meter",
      symbol: "m³",
      category: UnitCategory.VOLUME_3D,
    },
  ];
  for (const uom of uoms) {
    await prisma.uom.upsert({
      where: { code: uom.code },
      create: uom,
      update: { ...uom, deletedAt: null },
    });
  }

  const taxGroups = [
    { code: "VAT_14", name: "Standard VAT", rate: "14.00", isDefault: true },
    { code: "VAT_0", name: "Zero-rated VAT", rate: "0.00", isDefault: false },
    { code: "VAT_EXEMPT", name: "VAT exempt", rate: "0.00", isDefault: false },
  ];
  for (const taxGroup of taxGroups) {
    await prisma.taxGroup.upsert({
      where: { code: taxGroup.code },
      create: taxGroup,
      update: { ...taxGroup, deletedAt: null },
    });
  }

  for (const [code, name, nameAr] of governorates) {
    await prisma.governorate.upsert({
      where: { code },
      create: { code, name, nameAr },
      update: { name, nameAr, deletedAt: null },
    });
  }

  const leaveTypes = [
    {
      code: "ANNUAL",
      name: "Annual Leave",
      annualQuotaDays: "21",
      isPaid: true,
    },
    { code: "SICK", name: "Sick Leave", annualQuotaDays: "0", isPaid: true },
    {
      code: "UNPAID",
      name: "Unpaid Leave",
      annualQuotaDays: "0",
      isPaid: false,
    },
    {
      code: "MATERNITY",
      name: "Maternity Leave",
      annualQuotaDays: "0",
      isPaid: true,
    },
  ];
  for (const leaveType of leaveTypes) {
    await prisma.leaveType.upsert({
      where: { code: leaveType.code },
      create: leaveType,
      update: { ...leaveType, deletedAt: null },
    });
  }

  const salaryComponents = [
    {
      code: "BASIC",
      name: "Basic Salary",
      type: SalaryComponentType.EARNING,
      isTaxable: true,
    },
    {
      code: "HOUSING",
      name: "Housing Allowance",
      type: SalaryComponentType.EARNING,
      isTaxable: true,
    },
    {
      code: "TRANSPORT",
      name: "Transport Allowance",
      type: SalaryComponentType.EARNING,
      isTaxable: true,
    },
    {
      code: "OVERTIME",
      name: "Overtime",
      type: SalaryComponentType.EARNING,
      isTaxable: true,
    },
    {
      code: "INCOME_TAX",
      name: "Income Tax",
      type: SalaryComponentType.DEDUCTION,
      isTaxable: false,
    },
    {
      code: "SOCIAL_INSURANCE",
      name: "Social Insurance",
      type: SalaryComponentType.DEDUCTION,
      isTaxable: false,
    },
  ];
  for (const component of salaryComponents) {
    await prisma.salaryComponent.upsert({
      where: { code: component.code },
      create: component,
      update: { ...component, deletedAt: null },
    });
  }

  const year = new Date().getFullYear();
  await prisma.holidayCalendar.updateMany({
    where: { isDefault: true, deletedAt: null },
    data: { isDefault: false },
  });
  const calendar = await prisma.holidayCalendar.upsert({
    where: { name_year: { name: "Egypt Public Holidays", year } },
    create: { name: "Egypt Public Holidays", year, isDefault: true },
    update: { isDefault: true, deletedAt: null },
  });
  const holidays: Array<[string, string]> = [
    ["01-07", "Coptic Christmas"],
    ["01-25", "Revolution and Police Day"],
    ["04-25", "Sinai Liberation Day"],
    ["05-01", "Labor Day"],
    ["06-30", "June 30 Revolution"],
    ["07-23", "Revolution Day"],
    ["10-06", "Armed Forces Day"],
  ];
  for (const [monthDay, name] of holidays) {
    const date = new Date(`${year}-${monthDay}T00:00:00.000Z`);
    await prisma.holiday.upsert({
      where: { calendarId_date: { calendarId: calendar.id, date } },
      create: { calendarId: calendar.id, date, name },
      update: { name, deletedAt: null },
    });
  }

  const sequences: Array<[string, string]> = [
    ["INVOICE", "INV-"],
    ["SALES_ORDER", "SO-"],
    ["PURCHASE_ORDER", "PO-"],
    ["GOODS_RECEIPT", "GRN-"],
    ["BATCH", "BATCH-"],
    ["JOURNAL_ENTRY", "JE-"],
  ];
  for (const [code, prefix] of sequences) {
    await prisma.numberSequence.upsert({
      where: { code },
      create: { code, prefix },
      update: { prefix, deletedAt: null },
    });
  }

  console.log(
    `Seeded ${permissionIds.size} permissions, ${roles.length} roles, and the admin account ${adminEmail}.`,
  );
}

seed()
  .catch((error: unknown) => {
    console.error("Database seed failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
