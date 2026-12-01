import { useState } from "react";
import { Link } from "react-router-dom";

// Same sample the home carousel uses, pulled from the mint export.
const PFP_IDS = [1286, 521, 1884, 573, 143, 789, 1921, 491, 1564, 476, 1888, 841, 765, 723, 241, 1366, 281, 381, 1504, 538, 1543, 1818, 1841, 1926];

const NL_3D = "https://modonova.xyz/latch/neurolatch.html?id=1";

export default function Mint() {
  const [show3d, setShow3d] = useState(false);

  return (
    <div className="page-wrap">
      <section id="mint">
        <div className="wrap">
          <div style={{ marginBottom: "8px" }}>
            <Link to="/" style={{ fontSize: "10px", letterSpacing: "3px", color: "rgba(255,0,60,.6)", textDecoration: "none" }}>
              ← BACK TO HOME
            </Link>
          </div>
          <h2 className="section-h">MINT</h2>
          <p className="section-p">MADJACKET on Robinhood Chain. Every one found a wallet. Neurolatch is next.</p>

          {/* 01 · PFPs: sold out */}
          <div className="mint-sec"><i>01</i><h3>MADJACKET · RH</h3><span>Robinhood Chain</span></div>
          <div className="screen-card mint-sold">
            <div className="mint-sold-big">SOLD OUT</div>
            <div className="mint-sold-sub">1,999 / 1,999 · MINTED OUT · SEP 23 2026</div>
          </div>
          <div className="pfp-grid" aria-label="A sample of the sold-out MADJACKET collection">
            {PFP_IDS.map((id) => (
              <div className="pfp-cell" key={id}>
                <img src={`/pfp/rh/${id}.png`} alt={`MADJACKET #${id}`} loading="lazy" />
                <span className="pfp-stamp">SOLD OUT</span>
                <em>#{id}</em>
              </div>
            ))}
          </div>
          <div className="mint-opensea-row">
            <a className="wl-btn wl-btn--ghost dossier-opensea" href="https://opensea.io/collection/madjacket-rh/" target="_blank" rel="noopener noreferrer">
              VIEW ON OPENSEA → <span className="wl-blink">_</span>
            </a>
          </div>

          {/* 02 · Neurolatch */}
          <div className="mint-sec"><i>02</i><h3>NEUROLATCH V2</h3><span>Soulbound · one per holder</span></div>
          <div className="nl-card">
            <div className="nl-view">
              {show3d ? (
                <iframe title="Neurolatch 3D" src={NL_3D} loading="lazy" />
              ) : (
                <img src="/neurolatch/neurolatch.jpg" alt="Neurolatch, model TCT-D3" />
              )}
            </div>
            <div className="nl-body">
              <div className="nl-tag">TERRA COGNITA HOLDINGS · TCT-D3</div>
              <p>A pocket transceiver mailed to every MADJACKET holder. Bound to the wallet that receives it. The screen flashes red when something needs you. Each unit has its own serial, its own voice greeting and its own stats.</p>
              <ul>
                <li>Airdrop: free, one per holder wallet</li>
                <li>Soulbound · Robinhood Chain</li>
                <li>Perks in the game by original serial</li>
              </ul>
              <button className="wl-btn" onClick={() => setShow3d((v) => !v)}>
                {show3d ? "BACK TO STILL" : "VIEW IN 3D"}
              </button>
            </div>
          </div>

          {/* 03 · Depot */}
          <div className="mint-sec"><i>03</i><h3>E-WASTE DEPOT</h3><span>Cortex City Dept. of Sanitation</span></div>
          <div className="screen-card depot-card">
            <div>
              <div className="nl-tag">OP: YESTERDAY'S MODEL</div>
              <p>The old TCT-D3 is discontinued. Drop it in the bin, get the TCT-D3R, and bank XP by your original serial. No receipt, no refund. There is a receipt.</p>
            </div>
            <a className="wl-btn depot-btn" href="/mint/depot/">ENTER THE DEPOT →</a>
          </div>
        </div>
      </section>

      <footer>
        <div className="foot">
          <div>MADJACKET <span style={{ color: "var(--red)" }}>ARRIVAL</span></div>
          <div><Link to="/" style={{ color: "rgba(240,240,240,.25)", textDecoration: "none" }}>HOME</Link></div>
        </div>
      </footer>
    </div>
  );
}
