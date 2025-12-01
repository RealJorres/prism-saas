import RoleLayout from "../../layouts/RoleLayout";
import { adminMenu } from "./menu";
import api from "../../api";
import { useParams } from "react-router-dom";
import React, { useEffect, useState } from "react";

export default function StudentView() {
  const { id } = useParams();
  const [student, setStudent] = useState(null);

  useEffect(() => {
    api.get(`/students/${id}`).then(res => setStudent(res.data));
  }, [id]);

  if (!student) return <RoleLayout menu={adminMenu}><div>Loading...</div></RoleLayout>;

  return (
    <RoleLayout menu={adminMenu}>
      <div className="bg-white p-6 rounded shadow">
        <h2 className="text-2xl font-semibold">{student.name.first} {student.name.last}</h2>
        <p>Student #: {student.studentNumber}</p>
         <p><b>Birthdate:</b> {new Date(student.birthdate).toLocaleDateString()}</p>
        <p><b>Status:</b> {student.status}</p>
      </div>
    </RoleLayout>
  );
}
