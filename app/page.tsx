import styles from "./styles.module.css";
import React from "react";
import { Alfa_Slab_One } from "next/font/google";

const alfa = Alfa_Slab_One({
  weight: "400",
  subsets: ["latin"],
});

export default async function Home() {
  return (
    <main>
      <div className={styles.headerName}>
        <h1 className={`${styles.centerHeader} ${alfa.className}`}>
          ALEKSA <br /> MOMCILOVIC
        </h1>
      </div>
    </main>
  );
}
