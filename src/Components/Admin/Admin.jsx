import React from 'react'
import { Card, CardContent } from "@/components/ui/card";

function Admin() {
  return (
    <div className="p-6 mt-16">
      <h1 className="text-2xl font-bold mb-6">Super Admin Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="shadow-lg rounded-2xl">
          <CardContent className="p-6">
            <h2 className="text-lg font-semibold mb-2">Profile</h2>
            <Link
              to="/super-admin/profile"
              className="text-blue-500 hover:underline"
            >
              View Profile
            </Link>
          </CardContent>
        </Card>

        <Card className="shadow-lg rounded-2xl">
          <CardContent className="p-6">
            <h2 className="text-lg font-semibold mb-2">Manage Admins</h2>
            <Link
              to="/super-admin/create-admin"
              className="text-blue-500 hover:underline"
            >
              Create Admin
            </Link>
          </CardContent>
        </Card>

        <Card className="shadow-lg rounded-2xl">
          <CardContent className="p-6">
            <h2 className="text-lg font-semibold mb-2">Manage Trains</h2>
            <Link
              to="/super-admin/trains"
              className="text-blue-500 hover:underline"
            >
              Train Management
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default Admin