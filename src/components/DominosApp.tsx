import React, { useState } from "react";

type Domino = [number, number];

const DominoesApp = () => {
  const defaultDominoes: Domino[] = [
    [6, 1],
    [4, 3],
    [5, 1],
    [3, 4],
    [1, 1],
    [3, 4],
    [1, 2],
  ];

  const [dominoes, setDominoes] = useState(defaultDominoes);
  const [inputValue, setInputValue] = useState("");

  const countDoubles = (): number => {
    return dominoes.filter(
      (domino: [number, number]) => domino[0] === domino[1],
    ).length;
  };

  const handleSortASC = (): void => {
    const sorted = [...dominoes].sort((a, b) => {
      const totalA = a[0] + a[1];
      const totalB = b[0] + b[1];

      if (totalA !== totalB) {
        return totalA - totalB;
      }

      return a[0] - b[0];
    });
    setDominoes(sorted);
  };

  const handleSortDESC = (): void => {
    const sorted = [...dominoes].sort((a, b) => {
      const totalA = a[0] + a[1];
      const totalB = b[0] + b[1];

      if (totalA !== totalB) {
        return totalB - totalA;
      }

      return b[0] - a[0];
    });
    setDominoes(sorted);
  };

  const handleFlip = (): void => {
    const flipped = dominoes.map(
      (domino: [number, number]) => [domino[1], domino[0]] as Domino,
    );
    setDominoes(flipped);
  };

  const handleRemoveDup = (): void => {
    const seen = new Set<string>();
    const unique = dominoes.filter((domino: [number, number]) => {
      const normalized = [
        Math.min(domino[0], domino[1]),
        Math.max(domino[0], domino[1]),
      ].join(",");
      if (seen.has(normalized)) {
        return false;
      }
      seen.add(normalized);
      return true;
    });
    setDominoes(unique);
  };

  const handleRemoveByTotal = (): void => {
    const num = parseInt(inputValue);
    if (!isNaN(num)) {
      const filtered = dominoes.filter(
        (domino: [number, number]) => domino[0] + domino[1] !== num,
      );
      setDominoes(filtered);
      setInputValue("");
    }
  };

  const handleReset = (): void => {
    setDominoes(defaultDominoes);
    setInputValue("");
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Dominoes</h1>

      <div style={styles.card}>
        <h2 style={styles.cardTitle}>Source</h2>
        <p style={styles.sourceText}>{JSON.stringify(dominoes)}</p>
      </div>

      <div style={styles.card}>
        <h2 style={styles.cardTitle}>Double Numbers</h2>
        <p style={styles.doubleCount}>{countDoubles()}</p>
      </div>

      <div style={styles.dominoContainer}>
        {dominoes.map((domino, index) => (
          <div key={index} style={styles.dominoCard}>
            <div style={styles.dominoTop}>{domino[0]}</div>
            <div style={styles.dominoDivider}>–</div>
            <div style={styles.dominoBottom}>{domino[1]}</div>
          </div>
        ))}
      </div>

      <div style={styles.buttonGroup}>
        <button style={styles.button} onClick={handleSortASC}>
          Sort (ASC)
        </button>
        <button style={styles.button} onClick={handleSortDESC}>
          Sort (DESC)
        </button>
        <button style={styles.button} onClick={handleFlip}>
          Flip
        </button>
        <button style={styles.button} onClick={handleRemoveDup}>
          Remove Dup
        </button>
        <button style={styles.button} onClick={handleReset}>
          Reset
        </button>
      </div>

      <div style={styles.inputGroup}>
        <input
          type="number"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Input Number"
          style={styles.input}
          min="0"
        />
        <button style={styles.removeButton} onClick={handleRemoveByTotal}>
          Remove
        </button>
      </div>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    maxWidth: "800px",
    margin: "0 auto",
    padding: "2rem 1.5rem",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    backgroundColor: "var(--color-background-primary)",
    minHeight: "100vh",
  },
  title: {
    fontSize: "2.5rem",
    fontWeight: "600",
    color: "var(--color-text-primary)",
    marginBottom: "1.5rem",
    letterSpacing: "-0.5px",
  },
  card: {
    backgroundColor: "var(--color-background-secondary)",
    border: "1px solid var(--color-border-tertiary)",
    borderRadius: "8px",
    padding: "1rem 1.25rem",
    marginBottom: "1.25rem",
  },
  cardTitle: {
    fontSize: "1rem",
    fontWeight: "600",
    color: "var(--color-text-primary)",
    marginBottom: "0.75rem",
    marginTop: 0,
  },
  sourceText: {
    fontSize: "0.95rem",
    color: "var(--color-text-secondary)",
    margin: 0,
    fontFamily: "'Courier New', monospace",
    wordBreak: "break-all",
  },
  doubleCount: {
    fontSize: "2rem",
    fontWeight: "700",
    color: "var(--color-text-primary)",
    margin: 0,
  },
  dominoContainer: {
    display: "flex",
    flexWrap: "wrap",
    gap: "12px",
    marginBottom: "1.5rem",
    padding: "1rem",
    backgroundColor: "var(--color-background-secondary)",
    borderRadius: "8px",
    border: "1px solid var(--color-border-tertiary)",
  },
  dominoCard: {
    width: "70px",
    height: "130px",
    backgroundColor: "var(--color-background-primary)",
    border: "2px solid var(--color-text-primary)",
    borderRadius: "4px",
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
    borderLeft: "4px solid var(--color-text-primary)",
    borderRight: "4px solid var(--color-text-primary)",
  },
  dominoTop: {
    flex: 1,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "1.75rem",
    fontWeight: "700",
    color: "var(--color-text-primary)",
  },
  dominoDivider: {
    height: "24px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "1.5rem",
    color: "var(--color-text-primary)",
    fontWeight: "700",
  },
  dominoBottom: {
    flex: 1,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "1.75rem",
    fontWeight: "700",
    color: "var(--color-text-primary)",
  },
  buttonGroup: {
    display: "flex",
    gap: "10px",
    flexWrap: "wrap",
    marginBottom: "1.5rem",
  },
  button: {
    padding: "0.75rem 1.5rem",
    backgroundColor: "#3b82f6",
    color: "white",
    border: "none",
    borderRadius: "6px",
    fontSize: "0.95rem",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.2s ease",
    flex: "1 1 120px",
    minHeight: "44px",
  },
  inputGroup: {
    display: "flex",
    gap: "10px",
    marginTop: "1.5rem",
  },
  input: {
    flex: 1,
    padding: "0.75rem 1rem",
    border: "1px solid var(--color-border-tertiary)",
    borderRadius: "6px",
    fontSize: "1rem",
    color: "var(--color-text-primary)",
    backgroundColor: "var(--color-background-primary)",
    minHeight: "44px",
    boxSizing: "border-box",
  },
  removeButton: {
    padding: "0.75rem 1.5rem",
    backgroundColor: "#3b82f6",
    color: "white",
    border: "none",
    borderRadius: "6px",
    fontSize: "0.95rem",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.2s ease",
    minHeight: "44px",
    minWidth: "100px",
  },
};

const styleSheet = document.createElement("style");
styleSheet.textContent = `
  button:hover {
    opacity: 0.9;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
  }
  
  button:active {
    transform: translateY(0);
  }
  
  input:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }
`;
document.head.appendChild(styleSheet);

export default DominoesApp;
