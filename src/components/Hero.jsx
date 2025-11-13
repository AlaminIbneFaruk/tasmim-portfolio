
import ProjectsButton from "./ProjectsButton";
const Hero = () => {
  return (
    <div>
      <div id="home" className="hero min-h-screen font-display">
        <div className="hero-content flex-col md:flex-row-reverse items-center justify-center text-center w-full">
          <img
            src="/Tasnim.png"
            alt="Developer at work"
            className="max-w-sm rounded-2xl shadow-2xl min-h-[65vh] object-cover"
          />
          <div className="p-8">
            <h1 className="text-5xl font-bold cursor-pointer">HELLO</h1>
            <div>
              <h2 className="text-5xl mt-4 mb-6 ">I'm Mst. Tasmim,</h2>
              <div className="font-semibold text-4xl my-8 text-primary">
                {"a Web Developer"}
              </div>
            </div>
            <a
              href="/TasmimCV.pdf"
              rel="noopener noreferrer"
              target="_blank"
              className="btn btn-primary"
            >
              Download CV
            </a>
          </div>
        </div>
      </div>
      <div className="relative -mt-20">
        <div className="absolute w-full flex top-5 justify-center z-10">
          <ProjectsButton />
        </div>
      </div>
    </div>
  );
};

export default Hero;
