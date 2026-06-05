export default function Contact() {
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-gray-900">Contact Us</h1>
        <p className="text-gray-500">contact info</p>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl p-6 space-y-4">
        <div>
          <h3 className="font-semibold text-gray-800">Email</h3>
          <p className="text-gray-500">support@gmail.com</p>
        </div>

        <div>
          <h3 className="font-semibold text-gray-800">Phone</h3>
          <p className="text-gray-500">+995 555 123 456</p>
        </div>

        <div>
          <h3 className="font-semibold text-gray-800">Address</h3>
          <p className="text-gray-500">Tbilisi, Georgia</p>
        </div>
      </div>
    </div>
  );
}
