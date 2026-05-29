import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import dbConnect from "@/lib/db";
import User from "@/lib/models/User";
import RoleToggle from "@/components/Roletoggle";

export default async function UsersPage() {
  const session = await getServerSession(authOptions)

  if (!session) {
    redirect('/login')
  }

  if (session.user.role !== 'admin') {
    redirect('/dashboard')
  }

  await dbConnect()

  const users = await User.find()
    .select('-password')
    .sort({ createdAt: -1 })
    .lean()

  return (
    <div className="p-8 text-black">
      <h1 className="mb-8 text-3xl font-bold">
        Управління користувачами
      </h1>

      <div className="overflow-hidden rounded-xl border bg-white shadow">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-4 text-left">Ім'я</th>
              <th className="p-4 text-left">Email</th>
              <th className="p-4 text-left">Роль</th>
              <th className="p-4 text-left">Дії</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <tr
                key={user._id.toString()}
                className="border-t"
              >
                <td className="p-4">{user.name}</td>
                <td className="p-4">{user.email}</td>
                <td className="p-4">{user.role}</td>
                <td className="p-4">
                  <RoleToggle
                    userId={user._id.toString()}
                    currentRole={user.role}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}