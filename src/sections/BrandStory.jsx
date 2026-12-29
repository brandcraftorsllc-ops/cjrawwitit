import Img from '../components/Img.jsx';
import TapeLabel from '../components/TapeLabel.jsx';

export default function BrandStory() {
  return (
    <section className="grain relative overflow-hidden bg-raw">
      <div className="absolute inset-0">
        <Img
          name="screen-printing-studio"
          alt="Hands screen printing a shirt in a small garage studio"
          className="h-full w-full"
          sizes="max(100vw, 1150px)"
        />
        <div className="absolute inset-0 bg-raw/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-raw via-raw/70 to-transparent" />
      </div>
      <div className="relative z-10 mx-auto max-w-[1400px] px-4 py-20 sm:px-6 sm:py-28">
        <div className="max-w-2xl">
          <TapeLabel rotate={-3} variant="orange">
            Who we are
          </TapeLabel>
          <h2 className="mt-5 headline text-[clamp(2.2rem,6.5vw,4.8rem)] text-bone">
            Built from nothing.
            <br />
            Worn with everything.
          </h2>
          <p className="mt-6 max-w-xl font-body text-base leading-relaxed text-bone/75 sm:text-lg">
            Rawwitit started in Austin with one idea: wear it raw, wear it real. Every piece is designed by Cj Johnson
            for people who move different.
          </p>
          <p className="marker mt-5 -rotate-2 text-xl text-tape sm:text-2xl">– Cj</p>
        </div>
      </div>
    </section>
  );
}
