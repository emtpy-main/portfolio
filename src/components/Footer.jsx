import React from 'react';

export default function Footer() {
  return (
    <footer className="w-full py-12 border-t border-white/5 bg-transparent mt-20">
      <div className="max-w-screen-2xl mx-auto px-6 md:px-12 text-center">
        <p className="text-zinc-500 text-sm tracking-[0.2em] uppercase font-light">
          Created by <span className="text-white font-medium">Pratik Singh</span> &copy; {new Date().getFullYear()} — All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
