export default function Navbar() {
  return (
    <div className="flex justify-between items-center p-4 bg-white shadow">
      
      <div className="font-bold">AI Cofounder</div>

      <div className="flex items-center gap-4">
        <span>Credits: 10</span>
        
        <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
      </div>

    </div>
  );
}