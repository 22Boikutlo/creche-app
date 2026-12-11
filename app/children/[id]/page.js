import { notFound, redirect } from "next/navigation";
import sql from "@/lib/db";
import { requireAdmin } from "@/lib/session";
import ChildForm from "@/components/ChildForm/ChildForm";

export default async function EditChildPage({ params }) {
  await requireAdmin();
  const { id } = await params; // in Next.js 16, params is a promise
  const rows = await sql`SELECT * FROM children WHERE id = ${Number(id)}`;
  const child = rows[0];
  if (!child) notFound();

  async function updateChild(formData) {
    "use server";
    await requireAdmin();
    const f = Object.fromEntries(formData);
    await sql`
      UPDATE children SET
        full_name = ${f.full_name},
        date_of_birth = ${f.date_of_birth || null},
        gender = ${f.gender || null},
        allergies = ${f.allergies || null},
        medical_notes = ${f.medical_notes || null},
        feeding_notes = ${f.feeding_notes || null},
        doctor_name = ${f.doctor_name || null},
        doctor_phone = ${f.doctor_phone || null},
        parent_name = ${f.parent_name},
        parent_phone = ${f.parent_phone},
        emergency_name = ${f.emergency_name || null},
        emergency_phone = ${f.emergency_phone || null},
        authorised_collector = ${f.authorised_collector || null},
        monthly_fee = ${Number(f.monthly_fee) || 0},
        enrolled_on = ${f.enrolled_on}
      WHERE id = ${child.id}`;
    redirect("/children");
  }

  return (
    <main style={{ padding: "32px 48px" }}>
      <h1>Edit {child.full_name}</h1>
      <ChildForm action={updateChild} child={child} submitLabel="Save changes" />
    </main>
  );
}
