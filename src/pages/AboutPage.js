function AboutPage() {
  return (
    <div className="pt-40">
      <div className="px-20">
        <div className="w-full h-[450px] relative">
          <img
            className="w-full h-full object-cover"
            src="./img5.png"
            alt="bg"
          />
          <div className="absolute inset-0 w-full h-full flex justify-center items-end">
            <div className="text-6xl text-white font-unbounded w-2/3 text-center bg-black/70">
              Hey There! Welcome to{" "}
              <span className="text-orange-500">LUPIX!</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutPage;
