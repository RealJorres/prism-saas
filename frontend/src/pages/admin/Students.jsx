import RoleLayout from "../../layouts/RoleLayout";
import { adminMenu } from "./menu";
import React, { useEffect, useState } from "react";
import api from "../../api";

/* If you had internal components and markup inside the old Students.jsx,
   paste that inside the <RoleLayout> below. I provide a scaffold that also
   uses your old API calls (api.js). */

export default function Students() {
  const [students, setStudents] = useState([]);
  useEffect(() => {
    (async () => {
      try {
        const res = await api.get("/students");
        setStudents(res.data.data || res.data);
      } catch (err) {
        console.error(err);
      }
    })();
  }, []);

  return (
    <RoleLayout menu={adminMenu}>
      <h1 className="text-2xl font-semibold mb-4">Students</h1>
      <div className="overflow-x-auto bg-white rounded shadow p-4">
        <table className="table-auto w-full">
          <thead>
            <tr className="text-left">
              <th className="py-2">Name</th>
              <th className="py-2">Student #</th>
              <th className="py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map(s => (
              <tr key={s._id} className="border-t">
                <td className="py-2">{s.name?.first} {s.name?.last}</td>
                <td className="py-2">{s.studentNumber}</td>
                <td className="py-2">
                  <a className="btn btn-sm btn-primary" href={`/admin/students/${s._id}`}>View</a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </RoleLayout>
  );
}
