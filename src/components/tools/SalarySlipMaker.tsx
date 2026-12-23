"use client";

import { useEffect, useMemo, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { amountInWords } from "@/lib/tools/amountInWords";
import { formatPaise, toPaise } from "@/lib/tools/gst";
import { calculateSalary } from "@/lib/tools/salary";
import { PrintSheet } from "./PrintSheet";
import { formatDate, localIsoDate } from "./dates";
import { Field, inputClass, secondaryButtonClass } from "./ui";

const STORAGE_KEY = "dv-salary-employer";

interface Employee {
  name: string;
  relative: string;
  designation: string;
  code: string;
  uan: string;
  esi: string;
  bank: string;
}

const EMPTY_EMPLOYEE: Employee = {
  name: "",
  relative: "",
  designation: "",
  code: "",
  uan: "",
  esi: "",
  bank: "",
};

interface Row {
  id: number;
  label: string;
  amount: string;
}

const EARNINGS: Row[] = [
  { id: 1, label: "Basic", amount: "" },
  { id: 2, label: "Dearness allowance (DA)", amount: "" },
  { id: 3, label: "House rent allowance (HRA)", amount: "" },
  { id: 4, label: "Other allowance", amount: "" },
];

const DEDUCTIONS: Row[] = [
  { id: 1, label: "Provident fund (PF)", amount: "" },
  { id: 2, label: "ESI", amount: "" },
  { id: 3, label: "Professional tax", amount: "" },
  { id: 4, label: "Income tax (TDS)", amount: "" },
  { id: 5, label: "Advance or loan", amount: "" },
];

interface Month {
  value: string;
  label: string;
  days: number;
}

/** This month and the 23 before it, newest first. */
function recentMonths(): Month[] {
  const now = new Date();
  return Array.from({ length: 24 }, (_, i) => {
    const first = new Date(now.getFullYear(), now.getMonth() - i, 1);
    return {
      value: `${first.getFullYear()}-${first.getMonth() + 1}`,
      label: first.toLocaleDateString("en-IN", { month: "long", year: "numeric" }),
      days: new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate(),
    };
  });
}

export function SalarySlipMaker() {
  const [employer, setEmployer] = useState({ name: "", address: "" });
  const [remember, setRemember] = useState(false);
  const [employee, setEmployee] = useState<Employee>(EMPTY_EMPLOYEE);
  const [months, setMonths] = useState<Month[]>([]);
  const [month, setMonth] = useState("");
  const [issueDate, setIssueDate] = useState("");
  const [totalDays, setTotalDays] = useState("30");
  const [paidDays, setPaidDays] = useState("30");
  const [earnings, setEarnings] = useState<Row[]>(EARNINGS);
  const [overtime, setOvertime] = useState("");
  const [bonus, setBonus] = useState("");
  const [deductions, setDeductions] = useState<Row[]>(DEDUCTIONS);

  const chooseMonth = (next: Month) => {
    setMonth(next.value);
    setTotalDays(String(next.days));
    setPaidDays(String(next.days));
  };

  // Dates and saved details depend on the visitor's device, so they load after the page does
  useEffect(() => {
    const list = recentMonths();
    setMonths(list);
    chooseMonth(list[0]);
    setIssueDate(localIsoDate());
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (saved?.name) {
        setEmployer({ name: String(saved.name), address: String(saved.address ?? "") });
        setRemember(true);
      }
    } catch {
      // Storage is blocked or unreadable; start with an empty form
    }
  }, []);

  const saveEmployer = (keep: boolean, next = employer) => {
    try {
      if (keep) localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      else localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Storage is blocked; the form still works
    }
  };

  const updateEmployer = (patch: Partial<typeof employer>) => {
    const next = { ...employer, ...patch };
    setEmployer(next);
    if (remember) saveEmployer(true, next);
  };

  const pay = useMemo(
    () =>
      calculateSalary({
        rates: earnings.map((row) => toPaise(row.amount)),
        totalDays: Number(totalDays),
        paidDays: Number(paidDays),
        overtime: toPaise(overtime),
        bonus: toPaise(bonus),
        deductions: deductions.map((row) => toPaise(row.amount)),
      }),
    [earnings, totalDays, paidDays, overtime, bonus, deductions],
  );

  const tooManyDays = Number(paidDays) > Number(totalDays);
  const period = months.find((m) => m.value === month)?.label ?? "";
  const pfWages = Math.min((pay.earned[0] ?? 0) + (pay.earned[1] ?? 0), 25000_00);
  const pfHint = pfWages
    ? `12% of basic and DA is ${formatPaise(Math.round((pfWages * 0.12) / 100) * 100)}, counted on at most ₹25,000.`
    : "Employee's share only.";
  const deductionHints = [pfHint, "Only the employee's share.", "Maharashtra: mostly ₹200, and ₹300 in February."];

  const ready = Boolean(
    employer.name.trim() && employee.name.trim() && pay.gross > 0 && pay.net >= 0 && !tooManyDays,
  );

  const text = (
    key: keyof Employee,
    label: string,
    extra: { hint?: string; numeric?: boolean; max?: number } = {},
  ) => (
    <Field label={label} hint={extra.hint}>
      <input
        className={inputClass}
        value={employee[key]}
        inputMode={extra.numeric ? "numeric" : undefined}
        maxLength={extra.max ?? 80}
        onChange={(e) => setEmployee({ ...employee, [key]: e.target.value })}
      />
    </Field>
  );

  const rowEditor = (
    rows: Row[],
    setRows: (rows: Row[]) => void,
    fixed: number,
    hints: (string | undefined)[],
    addLabel: string,
  ) => (
    <>
      {rows.map((row, i) =>
        i < fixed ? (
          <Field key={row.id} label={`${row.label} (₹)`} hint={hints[i]}>
            <input
              className={inputClass}
              inputMode="decimal"
              value={row.amount}
              onChange={(e) =>
                setRows(rows.map((r) => (r.id === row.id ? { ...r, amount: e.target.value } : r)))
              }
            />
          </Field>
        ) : (
          <div key={row.id} className="grid grid-cols-[1fr_1fr_auto] items-end gap-2">
            <Field label="Name">
              <input
                className={inputClass}
                value={row.label}
                maxLength={40}
                onChange={(e) =>
                  setRows(rows.map((r) => (r.id === row.id ? { ...r, label: e.target.value } : r)))
                }
              />
            </Field>
            <Field label="Amount (₹)">
              <input
                className={inputClass}
                inputMode="decimal"
                value={row.amount}
                onChange={(e) =>
                  setRows(rows.map((r) => (r.id === row.id ? { ...r, amount: e.target.value } : r)))
                }
              />
            </Field>
            <button
              type="button"
              aria-label={`Remove ${row.label || "this line"}`}
              onClick={() => setRows(rows.filter((r) => r.id !== row.id))}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-stone-500 hover:bg-red-50 hover:text-red-700"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ),
      )}
      <button
        type="button"
        onClick={() =>
          setRows([...rows, { id: Math.max(...rows.map((r) => r.id)) + 1, label: "", amount: "" }])
        }
        className={secondaryButtonClass}
      >
        <Plus className="h-4 w-4" /> {addLabel}
      </button>
    </>
  );

  const identity: [string, string][] = (
    [
      ["Name of employee", employee.name || "Employee name"],
      ["Father's / mother's / spouse's name", employee.relative],
      ["Designation", employee.designation],
      ["Employee code", employee.code],
      ["UAN", employee.uan],
      ["ESI number", employee.esi],
      ["Bank account", employee.bank],
      ["Wage period", period],
      ["Attendance", `${paidDays || 0} paid days of ${totalDays || 0}`],
    ] as [string, string][]
  ).filter(([, value]) => value.trim());

  const earningLines = [
    ...earnings.map((row, i) => ({ label: row.label, rate: toPaise(row.amount), amount: pay.earned[i] })),
    { label: "Overtime wages", rate: 0, amount: toPaise(overtime) },
    { label: "Bonus or arrears", rate: 0, amount: toPaise(bonus) },
  ].filter((line) => line.amount > 0);
  const deductionLines = deductions
    .map((row) => ({ label: row.label, amount: toPaise(row.amount) }))
    .filter((line) => line.amount > 0);

  const cell = "px-1.5 py-1.5";
  const money = `${cell} whitespace-nowrap text-right tabular-nums`;

  return (
    <div className="space-y-8">
      <div className="grid gap-8 md:grid-cols-2">
        <fieldset className="min-w-0 space-y-4">
          <legend className="mb-3 text-lg font-bold text-[#141210]">Employer</legend>
          <Field label="Name of the business">
            <input
              className={inputClass}
              value={employer.name}
              maxLength={100}
              onChange={(e) => updateEmployer({ name: e.target.value })}
            />
          </Field>
          <Field label="Address">
            <textarea
              className={`${inputClass} min-h-20`}
              value={employer.address}
              onChange={(e) => updateEmployer({ address: e.target.value })}
            />
          </Field>
          <label className="flex items-start gap-2.5 text-sm text-stone-700">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => {
                setRemember(e.target.checked);
                saveEmployer(e.target.checked);
              }}
              className="mt-0.5 h-4 w-4 accent-[#C83B12]"
            />
            Remember the business name and address in this browser
          </label>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Month">
              <select
                className={inputClass}
                value={month}
                onChange={(e) => {
                  const next = months.find((m) => m.value === e.target.value);
                  if (next) chooseMonth(next);
                }}
              >
                {months.map((m) => (
                  <option key={m.value} value={m.value}>
                    {m.label}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Date of issue">
              <input
                type="date"
                className={inputClass}
                value={issueDate}
                onChange={(e) => setIssueDate(e.target.value)}
              />
            </Field>
            <Field label="Days counted" hint="Some employers count 26.">
              <input
                className={inputClass}
                inputMode="decimal"
                value={totalDays}
                onChange={(e) => setTotalDays(e.target.value)}
              />
            </Field>
            <Field
              label="Paid days"
              hint="Days worked and paid leave."
              error={tooManyDays ? "More than the days counted." : undefined}
            >
              <input
                className={inputClass}
                inputMode="decimal"
                value={paidDays}
                onChange={(e) => setPaidDays(e.target.value)}
              />
            </Field>
          </div>
        </fieldset>
        <fieldset className="min-w-0 space-y-4">
          <legend className="mb-3 text-lg font-bold text-[#141210]">Employee</legend>
          {text("name", "Name")}
          {text("relative", "Father's, mother's or spouse's name")}
          <div className="grid grid-cols-2 gap-4">
            {text("designation", "Designation")}
            {text("code", "Employee code, optional", { max: 20 })}
            {text("uan", "UAN, if in PF", { numeric: true, max: 14 })}
            {text("esi", "ESI number, if any", { numeric: true, max: 17 })}
          </div>
          {text("bank", "Bank account", {
            hint: "The last 4 digits are enough if you send the slip by WhatsApp or email.",
            max: 40,
          })}
        </fieldset>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        <fieldset className="min-w-0 space-y-4">
          <legend className="mb-1 text-lg font-bold text-[#141210]">Wages for a full month</legend>
          <p className="text-sm text-stone-600">
            Absent days are taken off by themselves, using the paid days above.
          </p>
          {rowEditor(earnings, setEarnings, EARNINGS.length, [], "Add an allowance")}
          <div className="grid grid-cols-2 gap-4">
            <Field label="Overtime (₹)" hint="Total for the month.">
              <input
                className={inputClass}
                inputMode="decimal"
                value={overtime}
                onChange={(e) => setOvertime(e.target.value)}
              />
            </Field>
            <Field label="Bonus or arrears (₹)" hint="Paid in full.">
              <input
                className={inputClass}
                inputMode="decimal"
                value={bonus}
                onChange={(e) => setBonus(e.target.value)}
              />
            </Field>
          </div>
        </fieldset>
        <fieldset className="min-w-0 space-y-4">
          <legend className="mb-1 text-lg font-bold text-[#141210]">Deductions</legend>
          <p className="text-sm text-stone-600">Leave a line empty and it stays off the slip.</p>
          {rowEditor(deductions, setDeductions, DEDUCTIONS.length, deductionHints, "Add a deduction")}
        </fieldset>
      </div>

      {pay.gross > 0 && pay.deductionTotal * 2 > pay.gross && (
        <p role="alert" className="rounded-2xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950">
          The deductions are more than half of the wages. Under the wage rules, the part above 50%
          has to be recovered in later months instead.
        </p>
      )}

      <PrintSheet
        fileName={`Salary slip ${employee.name.trim()} ${period}`.trim()}
        ready={ready}
        notReadyText={
          tooManyDays
            ? "The paid days cannot be more than the days counted."
            : pay.net < 0
              ? "The deductions are more than the wages."
              : "Add the business name, the employee's name and the wages."
        }
      >
        <div className="bg-white p-6 text-[13px] leading-relaxed text-black sm:p-8">
          <div className="border-b-2 border-black pb-3 text-center">
            <p className="break-words text-xl font-bold">{employer.name || "Name of the business"}</p>
            <p className="whitespace-pre-line break-words">{employer.address}</p>
          </div>
          <div className="flex flex-wrap items-baseline justify-between gap-2 py-3">
            <p className="text-lg font-bold">Wage slip{period && `, ${period}`}</p>
            <p>Date of issue: {formatDate(issueDate)}</p>
          </div>
          <dl className="grid gap-x-8 gap-y-1 border-y border-stone-300 py-3 sm:grid-cols-2">
            {identity.map(([label, value]) => (
              <div key={label} className="flex justify-between gap-3">
                <dt className="text-stone-700">{label}</dt>
                <dd className="min-w-0 break-words text-right font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="grid gap-6 pt-4 sm:grid-cols-[3fr_2fr]">
            <table className="w-full border-collapse self-start text-left">
              <thead>
                <tr className="border-y border-black">
                  <th className={cell}>Earnings</th>
                  <th className={`${cell} text-right`}>Rate a month</th>
                  <th className={`${cell} text-right`}>Earned</th>
                </tr>
              </thead>
              <tbody>
                {earningLines.map((line, i) => (
                  <tr key={i} className="border-b border-stone-300 align-top">
                    <td className={cell}>{line.label || "Allowance"}</td>
                    <td className={money}>{line.rate ? formatPaise(line.rate) : ""}</td>
                    <td className={money}>{formatPaise(line.amount)}</td>
                  </tr>
                ))}
                <tr className="font-bold">
                  <td className={cell} colSpan={2}>
                    Gross wages
                  </td>
                  <td className={money}>{formatPaise(pay.gross)}</td>
                </tr>
              </tbody>
            </table>
            <table className="w-full border-collapse self-start text-left">
              <thead>
                <tr className="border-y border-black">
                  <th className={cell}>Deductions</th>
                  <th className={`${cell} text-right`}>Amount</th>
                </tr>
              </thead>
              <tbody>
                {deductionLines.map((line, i) => (
                  <tr key={i} className="border-b border-stone-300 align-top">
                    <td className={cell}>{line.label || "Other"}</td>
                    <td className={money}>{formatPaise(line.amount)}</td>
                  </tr>
                ))}
                <tr className="font-bold">
                  <td className={cell}>Total deductions</td>
                  <td className={money}>{formatPaise(pay.deductionTotal)}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="mt-4 border-y-2 border-black py-2.5">
            <p className="flex justify-between gap-4 text-base font-bold">
              <span>Net wages paid</span>
              <span className="tabular-nums">{formatPaise(Math.max(0, pay.net))}</span>
            </p>
            <p>{pay.net > 0 ? amountInWords(pay.net, "en") : ""}</p>
          </div>
          <div className="flex justify-end pt-14">
            <p className="border-t border-black pt-1 text-center">Employer / pay-in-charge signature</p>
          </div>
        </div>
      </PrintSheet>
    </div>
  );
}
