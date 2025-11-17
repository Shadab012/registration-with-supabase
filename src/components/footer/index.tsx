export default function Footer() {
  return (
    <footer className="w-full bg-white border-t border-gray-200 shadow-inner px-6 py-3 text-center text-sm text-gray-500">
      © {new Date().getFullYear()} StarterKit. All rights reserved.
    </footer>
  );
}
