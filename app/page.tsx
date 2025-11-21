import styles from "./styles.module.css";
import React from "react";
import { Alfa_Slab_One } from "next/font/google";
import Image from "next/image";
import { getHomepageImage } from "@/lib/contentful";

const alfa = Alfa_Slab_One({
  weight: "400",
  subsets: ["latin"],
});

export default async function Home() {
  const image = await getHomepageImage();

  return (
    <main>
      <div className={styles.headerName}>
        <h1 className={`${styles.centerHeader} ${alfa.className}`}>
          ALEKSA <br /> MOMCILOVIC
        </h1>
      </div>

      {image && (
        <div style={{ marginTop: "40px", textAlign: "center" }}>
          <Image
            src={image.url}
            alt={image.title}
            width={image.width}
            height={image.height}
            style={{ maxWidth: "100%", height: "auto" }}
          />
        </div>
      )}
    </main>
  );
}
