import { Fragment } from "react";
import { site } from "@/data/site";
import s from "./opening.module.css";

const text = site.manifesto.replace(/\.$/, "").split(" ");
const tail = text.pop();

/** Cümlenin son noktası yazı değil, yolculuktaki noktanın konacağı yer. Ekran okuyucu gerçek "." karakterini okur. */
export function Manifesto() {
  return (
    <div className={s.track}>
      <div data-panel className={`${s.panel} gutter`}>
        <div className={s.manifestoColumn}>
          <p className={s.manifesto}>
            {text.map((word, i) => (
              <Fragment key={i}>
                <span data-word>{word}</span>{" "}
              </Fragment>
            ))}
            <span className="whitespace-nowrap">
              <span data-word>{tail}</span>
              <span className="sr-only">.</span>
              <span data-period aria-hidden className={s.period} />
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
