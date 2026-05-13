import React, { useEffect, useMemo, useState } from "react";

type Status = "pending" | "confirmed" | "cancelled";

type Physician = {
  id: number;
  name: string;
  specialty: string;
  availableTimes: string[];
};

type Booking = {
  id: number;
  physicianId: number;
  physicianName: string;
  appointmentTime: string;
  patientName: string;
  patientEmail: string;
  patientPhone: string;
  reason: string;
  status: Status;
  createdAt: string;
};

const physicians: Physician[] = [
  {
    id: 1,
    name: "Dr. Sarah Patel",
    specialty: "Family Medicine",
    availableTimes: [
      "2026-05-15 09:00 AM",
      "2026-05-15 10:30 AM",
      "2026-05-16 02:00 PM",
    ],
  },
  {
    id: 2,
    name: "Dr. Michael Chen",
    specialty: "Dermatology",
    availableTimes: [
      "2026-05-15 01:00 PM",
      "2026-05-17 11:00 AM",
      "2026-05-18 03:30 PM",
    ],
  },
  {
    id: 3,
    name: "Dr. Amina Khan",
    specialty: "Pediatrics",
    availableTimes: [
      "2026-05-16 09:30 AM",
      "2026-05-16 12:00 PM",
      "2026-05-19 04:00 PM",
    ],
  },
];

const STORAGE_KEY = "patient-bookings-demo";

export default function PatientBookingFlow() {
  const [selectedPhysicianId, setSelectedPhysicianId] = useState<number>(physicians[0].id);
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [patientName, setPatientName] = useState("");
  const [patientEmail, setPatientEmail] = useState("");
  const [patientPhone, setPatientPhone] = useState("");
  const [reason, setReason] = useState("");
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [activeTab, setActiveTab] = useState<"patient" | "admin">("patient");

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setBookings(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
  }, [bookings]);

  const selectedPhysician = useMemo(() => {
    return physicians.find((doctor) => doctor.id === selectedPhysicianId) || physicians[0];
  }, [selectedPhysicianId]);

  const bookedTimesForSelectedDoctor = bookings
    .filter(
      (booking) =>
        booking.physicianId === selectedPhysicianId && booking.status !== "cancelled"
    )
    .map((booking) => booking.appointmentTime);

  const availableTimes = selectedPhysician.availableTimes.filter(
    (time) => !bookedTimesForSelectedDoctor.includes(time)
  );

  function resetForm() {
    setSelectedTime("");
    setPatientName("");
    setPatientEmail("");
    setPatientPhone("");
    setReason("");
  }

  function handleBookingSubmit(event: React.FormEvent) {
    event.preventDefault();

    if (!selectedTime || !patientName || !patientEmail || !patientPhone || !reason) {
      alert("Please fill in all fields before booking.");
      return;
    }

    const newBooking: Booking = {
      id: Date.now(),
      physicianId: selectedPhysician.id,
      physicianName: selectedPhysician.name,
      appointmentTime: selectedTime,
      patientName,
      patientEmail,
      patientPhone,
      reason,
      status: "pending",
      createdAt: new Date().toLocaleString(),
    };

    setBookings((currentBookings) => [newBooking, ...currentBookings]);
    resetForm();
    alert("Appointment request submitted. Status: pending.");
  }

  function updateBookingStatus(bookingId: number, status: Status) {
    setBookings((currentBookings) =>
      currentBookings.map((booking) =>
        booking.id === bookingId ? { ...booking, status } : booking
      )
    );
  }

  function clearAllBookings() {
    if (confirm("Are you sure you want to clear all bookings?")) {
      setBookings([]);
    }
  }

  return (
    <main className="min-h-screen bg-slate-100 p-6 text-slate-900">
      <div className="mx-auto max-w-6xl">
        <header className="mb-6">
          <h1 className="text-3xl font-bold">Patient Booking Demo</h1>
          <p className="mt-2 text-slate-600">
            Simple appointment booking flow using React, TypeScript, mock data, and localStorage.
          </p>
        </header>

        <div className="mb-6 flex gap-3">
          <button
            onClick={() => setActiveTab("patient")}
            className={`rounded-xl px-4 py-2 font-medium shadow-sm ${
              activeTab === "patient"
                ? "bg-slate-900 text-white"
                : "bg-white text-slate-700"
            }`}
          >
            Patient View
          </button>
          <button
            onClick={() => setActiveTab("admin")}
            className={`rounded-xl px-4 py-2 font-medium shadow-sm ${
              activeTab === "admin"
                ? "bg-slate-900 text-white"
                : "bg-white text-slate-700"
            }`}
          >
            Physician/Admin View
          </button>
        </div>

        {activeTab === "patient" && (
          <section className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <h2 className="mb-4 text-xl font-semibold">Book an Appointment</h2>

              <form onSubmit={handleBookingSubmit} className="space-y-4">
                <div>
                  <label className="mb-1 block font-medium">Choose Physician</label>
                  <select
                    value={selectedPhysicianId}
                    onChange={(event) => {
                      setSelectedPhysicianId(Number(event.target.value));
                      setSelectedTime("");
                    }}
                    className="w-full rounded-xl border border-slate-300 p-3"
                  >
                    {physicians.map((doctor) => (
                      <option key={doctor.id} value={doctor.id}>
                        {doctor.name} — {doctor.specialty}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block font-medium">Available Times</label>
                  <select
                    value={selectedTime}
                    onChange={(event) => setSelectedTime(event.target.value)}
                    className="w-full rounded-xl border border-slate-300 p-3"
                  >
                    <option value="">Select a time</option>
                    {availableTimes.map((time) => (
                      <option key={time} value={time}>
                        {time}
                      </option>
                    ))}
                  </select>
                  {availableTimes.length === 0 && (
                    <p className="mt-2 text-sm text-red-600">
                      No available times left for this physician.
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-1 block font-medium">Patient Name</label>
                  <input
                    value={patientName}
                    onChange={(event) => setPatientName(event.target.value)}
                    className="w-full rounded-xl border border-slate-300 p-3"
                    placeholder="Enter full name"
                  />
                </div>

                <div>
                  <label className="mb-1 block font-medium">Email</label>
                  <input
                    type="email"
                    value={patientEmail}
                    onChange={(event) => setPatientEmail(event.target.value)}
                    className="w-full rounded-xl border border-slate-300 p-3"
                    placeholder="patient@email.com"
                  />
                </div>

                <div>
                  <label className="mb-1 block font-medium">Phone</label>
                  <input
                    value={patientPhone}
                    onChange={(event) => setPatientPhone(event.target.value)}
                    className="w-full rounded-xl border border-slate-300 p-3"
                    placeholder="123-456-7890"
                  />
                </div>

                <div>
                  <label className="mb-1 block font-medium">Reason for Visit</label>
                  <textarea
                    value={reason}
                    onChange={(event) => setReason(event.target.value)}
                    className="min-h-28 w-full rounded-xl border border-slate-300 p-3"
                    placeholder="Briefly describe the reason for your appointment"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-xl bg-slate-900 px-4 py-3 font-semibold text-white hover:bg-slate-700"
                >
                  Request Appointment
                </button>
              </form>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <h2 className="mb-4 text-xl font-semibold">Selected Physician</h2>
              <div className="rounded-xl border border-slate-200 p-4">
                <h3 className="text-lg font-bold">{selectedPhysician.name}</h3>
                <p className="text-slate-600">{selectedPhysician.specialty}</p>
                <p className="mt-4 text-sm text-slate-500">
                  Available appointments shown here are mock slots. Once a patient requests a slot,
                  it becomes unavailable unless the booking is cancelled.
                </p>
              </div>
            </div>
          </section>
        )}

        {activeTab === "admin" && (
          <section className="rounded-2xl bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold">Upcoming Bookings</h2>
                <p className="text-slate-600">
                  Confirm, cancel, or review appointment requests.
                </p>
              </div>
              {bookings.length > 0 && (
                <button
                  onClick={clearAllBookings}
                  className="rounded-xl border border-red-300 px-4 py-2 text-sm font-medium text-red-700 hover:bg-red-50"
                >
                  Clear All
                </button>
              )}
            </div>

            {bookings.length === 0 ? (
              <p className="rounded-xl border border-dashed border-slate-300 p-6 text-center text-slate-500">
                No bookings yet.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50">
                      <th className="p-3">Patient</th>
                      <th className="p-3">Physician</th>
                      <th className="p-3">Time</th>
                      <th className="p-3">Reason</th>
                      <th className="p-3">Status</th>
                      <th className="p-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookings.map((booking) => (
                      <tr key={booking.id} className="border-b border-slate-100">
                        <td className="p-3 align-top">
                          <div className="font-medium">{booking.patientName}</div>
                          <div className="text-sm text-slate-500">{booking.patientEmail}</div>
                          <div className="text-sm text-slate-500">{booking.patientPhone}</div>
                        </td>
                        <td className="p-3 align-top">{booking.physicianName}</td>
                        <td className="p-3 align-top">{booking.appointmentTime}</td>
                        <td className="max-w-xs p-3 align-top text-sm text-slate-600">
                          {booking.reason}
                        </td>
                        <td className="p-3 align-top">
                          <span
                            className={`rounded-full px-3 py-1 text-sm font-medium ${
                              booking.status === "confirmed"
                                ? "bg-green-100 text-green-700"
                                : booking.status === "cancelled"
                                ? "bg-red-100 text-red-700"
                                : "bg-yellow-100 text-yellow-700"
                            }`}
                          >
                            {booking.status}
                          </span>
                        </td>
                        <td className="p-3 align-top">
                          <div className="flex flex-wrap gap-2">
                            <button
                              onClick={() => updateBookingStatus(booking.id, "confirmed")}
                              className="rounded-lg bg-green-600 px-3 py-2 text-sm font-medium text-white hover:bg-green-700"
                            >
                              Confirm
                            </button>
                            <button
                              onClick={() => updateBookingStatus(booking.id, "cancelled")}
                              className="rounded-lg bg-red-600 px-3 py-2 text-sm font-medium text-white hover:bg-red-700"
                            >
                              Cancel
                            </button>
                            <button
                              onClick={() => updateBookingStatus(booking.id, "pending")}
                              className="rounded-lg bg-slate-200 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-300"
                            >
                              Pending
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}
      </div>
    </main>
  );
}
