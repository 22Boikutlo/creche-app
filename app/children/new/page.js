import { redirect } from "next/navigation";
import sql from "@/lib/db";
import { requireAdmin } from "@/lib/session";
import ChildForm from "@/components/ChildForm/ChildForm";

export default async function NewChildPage() {
  await requireAdmin();

  // Server function: runs on the server when the form is submitted.
  async function addChild(formData) {
    "use server";
    await requireAdmin(); // check again, a server function can be called directly
    const f = Object.fromEntries(formData);
    await sql`
      INSERT INTO children
        (full_name, date_of_birth, gender, allergies, medical_notes, feeding_notes,
         doctor_name, doctor_phone, parent_name, parent_phone,
         emergency_name, emergency_phone, authorised_collector, monthly_fee, enrolled_on)
      VALUES
        (${f.full_name}, ${f.date_of_birth || null}, ${f.gender || null},
         ${f.allergies || null}, ${f.medical_notes || null}, ${f.feeding_notes || null},
         ${f.doctor_name || null}, ${f.doctor_phone || null},
         ${f.parent_name}, ${f.parent_phone},
         ${f.emergency_name || null}, ${f.emergency_phone || null},
         ${f.authorised_collector || null},
         ${Number(f.monthly_fee) || 0}, ${f.enrolled_on})`;
    redirect("/children");
  }

  return (
    <main style={{ padding: "32px 48px" }}>
      <h1>Add a child</h1>
      <ChildForm action={addChild} submitLabel="Save child" />
    </main>
  );
}
