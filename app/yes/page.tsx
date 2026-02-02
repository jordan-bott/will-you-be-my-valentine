export default function Yes() {
  return (
    <div>
      <h1 className="text-[400px] text-blue-600 hover:animate-bounce cursor-pointer">
        YAY
      </h1>
      <h2 className="text-2xl justify-self-center w-vw hover:scale-[400%] hover:text-pink-400">
        Love you
      </h2>
      <div>
        <iframe
          data-testid="embed-iframe"
          className="rounded-3xl absolute bottom-[10%] right-[10%]"
          src="https://open.spotify.com/embed/track/0FlwhvrncUKrEAhzunmCKm?utm_source=generator&theme=0"
          width="20%"
          height="152"
          allow="autoplay"
          loading="lazy"
        ></iframe>
      </div>
    </div>
  );
}
