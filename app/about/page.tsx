import type { Metadata } from "next";
import Link from "next/link";
import styles from "./about.module.css";

export const metadata: Metadata = {
  title: "About — Joshua Detector",
  description:
    "How the Joshua Detector works: a custom-trained YOLO model served through an Ultralytics endpoint and a Next.js app on Vercel.",
};

const STEPS = [
  {
    title: "Pick an image",
    body: "Choose one of the sample photos, upload your own, or capture a frame with your webcam. The browser resizes everything to at most 1280 px and re-encodes it as JPEG before sending.",
  },
  {
    title: "Server-side proxy",
    body: "The resized image goes to /api/predict — a Next.js route on Vercel. That route adds the Ultralytics API key and forwards the request, so the key never reaches the browser.",
  },
  {
    title: "YOLO detection",
    body: "A custom-trained Ultralytics model scans the frame for the “joshua” class. The response comes back with bounding boxes and confidence scores, and the app turns that into a verdict.",
  },
];

const STACK = [
  "Next.js (App Router)",
  "TypeScript",
  "Ultralytics YOLO",
  "Vercel",
];

export default function AboutPage() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <nav className={styles.topBar} aria-label="Site">
          <Link href="/" className={styles.brand}>
            Joshua Detector
          </Link>
          <Link href="/" className={styles.backLink}>
            ← Back to the detector
          </Link>
        </nav>

        <header className={styles.header}>
          <span className={styles.badge}>About the project</span>
          <h1 className={styles.title}>
            A YOLO model that answers <span className={styles.accent}>“is this Joshua?”</span>
          </h1>
          <p className={styles.lede}>
            This is a small course project that trains an object-detection model on a private set
            of photos and wraps it in a simple web app. Upload an image or grab a webcam frame and
            the model reports whether Joshua is in it, plus how confident it is.
          </p>
        </header>

        <section className={styles.section} aria-labelledby="how-it-works">
          <h2 id="how-it-works" className={styles.sectionTitle}>
            How it works
          </h2>
          <ol className={styles.cardGrid}>
            {STEPS.map((step, index) => (
              <li key={step.title} className={styles.card}>
                <span className={styles.stepNumber} aria-hidden="true">
                  {index + 1}
                </span>
                <h3 className={styles.cardTitle}>{step.title}</h3>
                <p className={styles.cardBody}>{step.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.section} aria-labelledby="privacy">
          <h2 id="privacy" className={styles.sectionTitle}>
            Privacy &amp; safety
          </h2>
          <div className={styles.card}>
            <ul className={styles.list}>
              <li>
                The <code className={styles.code}>ULTRALYTICS_API_KEY</code> lives only in Vercel
                environment variables and is used by the server-side proxy — it is never exposed to
                the browser.
              </li>
              <li>Images are processed in memory and are not stored by this app.</li>
              <li>
                Webcam access stays in your browser. A frame is only sent when you press{" "}
                <strong>Capture &amp; scan</strong>.
              </li>
              <li>
                The training photos and model weights are not committed to the repository; only the
                deployed model is used by the app.
              </li>
            </ul>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="built-with">
          <h2 id="built-with" className={styles.sectionTitle}>
            Built with
          </h2>
          <ul className={styles.chips}>
            {STACK.map((item) => (
              <li key={item} className={styles.chip}>
                {item}
              </li>
            ))}
          </ul>
        </section>

        <footer className={styles.footer}>
          <p>
            Note: this is a learning project, and the model can produce false positives on faces it
            has not seen during training.
          </p>
          <div className={styles.actions}>
            <Link href="/" className={styles.primaryLink}>
              Try the detector
            </Link>
            <a
              href="https://github.com/sniper-xtd/joshua-detector"
              className={styles.secondaryLink}
              target="_blank"
              rel="noreferrer"
            >
              View source on GitHub
            </a>
          </div>
        </footer>
      </main>
    </div>
  );
}
