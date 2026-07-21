"use client";

import { useEffect, useState } from "react";
import type { Nominee, AddNomineeFormData } from "@/types";
import AddNomineeModal from "@/components/nominees/AddNomineeModal";

const API_URL = "http://13.206.185.109:8105";

export default function NomineesPage() {
  const [nominees, setNominees] = useState<Nominee[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState("");

  const fetchNominees = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(`${API_URL}/nominees`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        console.error("Failed to fetch nominees");
        return;
      }

      const data = await response.json();
      console.log("Nominees response:", JSON.stringify(data, null, 2));
     setNominees(data.nominees ?? []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchNominees();
  }, []);

  const filtered = nominees.filter((n) => {
    return (
      n.nomineeName.toLowerCase().includes(search.toLowerCase()) ||
      n.email.toLowerCase().includes(search.toLowerCase())
    );
  });

  const handleSave = async (data: AddNomineeFormData) => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(`${API_URL}/nominees`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          nominee_name: data.nomineeName,
          relationship: data.relationship,
          dob: data.dob,
          phone: data.phone,
          email: data.email,
          address: data.address,
          nominee_type: data.nomineeType,
          share_allocation: data.shareAllocation,
        }),
      });

      if (!response.ok) {
        alert("Failed to add nominee");
        return;
      }

      setShowModal(false);
      fetchNominees();
    } catch (err) {
      console.error(err);
      alert("Something went wrong");
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(`${API_URL}/nominees/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        fetchNominees();
      } else {
        alert("Delete failed");
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1
            className="text-2xl font-bold text-white"
            style={{ fontFamily: "Hanken Grotesk" }}
          >
            Nominees
          </h1>

          <p
            className="text-sm text-[#8B949E] mt-1"
            style={{ fontFamily: "Inter" }}
          >
            Manage and verify all registered nominee identities.
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-4 py-2.5 rounded-lg text-sm font-medium transition-all"
          style={{ fontFamily: "Hanken Grotesk" }}
        >
          <span className="material-symbols-outlined text-[18px]">
            person_add
          </span>

          Add New Nominee
        </button>
      </div>

      {/* Search */}

      <div className="relative max-w-sm">
        <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#8B949E]">
          search
        </span>

        <input
          type="text"
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2 bg-[#161B22] border border-[#21262d] rounded-lg text-white"
        />
      </div>

          {/* Table */}
      <div className="bg-[#161B22] border border-[#21262d] rounded-xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[#21262d] bg-[#0d1117]">
              {[
                "NAME",
                "RELATIONSHIP",
                "EMAIL",
                "PHONE",
                "TYPE",
                "ALLOCATION",
                "CREATED",
                "ACTIONS",
              ].map((h) => (
                <th
                  key={h}
                  className="text-left text-[11px] font-mono uppercase tracking-widest text-[#8B949E] px-4 py-3"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-[#21262d]">
            {filtered.length === 0 ? (
              <tr>
                <td
                  colSpan={8}
                  className="px-4 py-12 text-center text-[#8B949E]"
                >
                  No nominees found.
                </td>
              </tr>
            ) : (
              filtered.map((n) => (
                <tr key={n.id} className="hover:bg-[#0d1117]">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                        <span className="text-xs font-bold text-primary">
                          {n.nomineeName.charAt(0)}
                        </span>
                      </div>

                      <span className="text-white">
                        {n.nomineeName}
                      </span>
                    </div>
                  </td>

                  <td className="px-4 py-3">
                    {n.relationship}
                  </td>

                  <td className="px-4 py-3">
                    {n.email}
                  </td>

                  <td className="px-4 py-3">
                    {n.phone}
                  </td>

                  <td className="px-4 py-3">
                    {n.nomineeType}
                  </td>

                  <td className="px-4 py-3">
                    {n.shareAllocation}%
                  </td>

                  <td className="px-4 py-3">
                    {new Date(n.createdAt).toLocaleDateString()}
                  </td>

                  <td className="px-4 py-3">
                    <button
                      onClick={() => handleDelete(n.id)}
                      className="text-red-400 hover:text-red-300"
                    >
                      <span className="material-symbols-outlined">
                        delete
                      </span>
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <AddNomineeModal
          onClose={() => setShowModal(false)}
          onSave={handleSave}
        />
      )}
    </div>
  );
}