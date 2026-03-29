import Banner from "./banner";
import styles from "./page.module.css";

export async function generateStaticParams() {
  return [
    { slug: "mega-fortune-slots" },
    { slug: "royal-poker-pro" },
    { slug: "golden-chips-casino" },
    { slug: "lucky-777-slots" },
  ];
}
export default function Home() {
  return (
    <div className={styles.container}>
      {/* HEADER */}
      <header className={styles.header}>
       
        <div className={styles.bannerdiv}>
          <Banner />

        </div>
        

      </header>


      {/* HERO */}
      <section className={styles.hero}>
      <div>
          <div className={styles.logo}>✨ GOLDEN CASINO</div>
          <nav>
            <a>Games</a>
            <a>Promotions</a>
            <a>About</a>
          </nav>
        </div>
        <h1>
          Welcome to the Ultimate{" "}
          <span className={styles.gradientText}>Gaming Experience</span>
        </h1>
        <p>Download your favorite casino games and start winning today!</p>

        <button className={styles.primaryBtn}>
          Explore Games ✨
        </button>
      </section>

      {/* SEARCH BAR */}
      <div className={styles.searchBox}>
        <input placeholder="Search games..." />
        <div className={styles.filters}>
          <button className={styles.active}>All Games</button>
          <button>Slots</button>
          <button>Poker</button>
          <button>Roulette</button>
        </div>
      </div>

      {/* GAME CARDS */}
      <section className={styles.grid}>
        {["Mega Fortune Slots", "Royal Poker Pro", "Golden Chips Casino", "Lucky 777 Slots"].map((game, i) => (
          <div key={i} className={styles.card}>
            <div className={styles.cardImage}></div>

            <div className={styles.cardBody}>
              <h3>{game}</h3>
              <p>Experience premium casino gameplay</p>

              <button className={styles.downloadBtn}>
                ⬇ Download Now
              </button>
            </div>
          </div>
        ))}
      </section>

      {/* FOOTER */}
      <footer className={styles.footer}>
        <div className={styles.footerGrid}>
          <div>
            <h4>About Golden Casino</h4>
            <p>Your premier destination for the best casino games.</p>
          </div>

          <div>
            <h4>Quick Links</h4>
            <p>Privacy Policy</p>
            <p>Terms of Service</p>
            <p>Support</p>
          </div>

          <div>
            <h4>Contact</h4>
            <p>Email: support@goldencasino.com</p>
            <p>Available 24/7</p>
          </div>
        </div>

        <div className={styles.copy}>
          © 2025 Golden Casino. All rights reserved.
        </div>
      </footer>
    </div>
  );
}