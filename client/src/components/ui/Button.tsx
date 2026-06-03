export function Button({ children }: any) {
  return (
    <button className="px-4 py-2 bg-black text-white rounded">
      {children}
    </button>
  );
}