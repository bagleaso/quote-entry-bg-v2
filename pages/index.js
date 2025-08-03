
import Head from 'next/head'

export default function Home() {
  return (
    <div className="max-w-xl mx-auto mt-10 space-y-6">
      <div className="p-6 space-y-4 border rounded-lg shadow">
        <h2 className="text-2xl font-bold">Customer Info Input (v1.5)</h2>

        <div className="space-y-2">
          <label htmlFor="lastName" className="block font-medium">Last Name</label>
          <input id="lastName" className="w-full p-2 border rounded" placeholder="Enter last name" />
        </div>

        <div className="space-y-2">
          <label htmlFor="address" className="block font-medium">Address</label>
          <input id="address" className="w-full p-2 border rounded" placeholder="Enter address" />
        </div>

        <div className="space-y-2">
          <label htmlFor="gateCode" className="block font-medium">Gate Code</label>
          <input id="gateCode" className="w-full p-2 border rounded" placeholder="Enter gate code" />
        </div>

        <div className="space-y-2">
          <label htmlFor="phone" className="block font-medium">Phone</label>
          <input id="phone" className="w-full p-2 border rounded" placeholder="Enter phone number" />
        </div>

        <div className="space-y-2">
          <label htmlFor="email" className="block font-medium">Email</label>
          <input id="email" className="w-full p-2 border rounded" placeholder="Enter email address" />
        </div>
      </div>
    </div>
  )
}
