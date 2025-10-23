function Brand({ path }) {
  return (
    <div className="flex items-center justify-center bg-white/20 px-4 py-2 rounded-xl w-32 h-28">
      <img src={path} alt="icons" className="w-28 h-24" />
    </div>
  );
}

export default Brand;
