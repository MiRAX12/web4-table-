import App from "../App";
import arrow from "../resources/arrow.png";
import { useEffect, useState } from "react";


export default function Table() {
  const [isOpen, setIsOpen] = useState(false);
  const [rows, setRows] = useState([]);
  async function loadAttempts() {
    const res = await fetch("http://localhost:9001/attempts");
    const data = await res.json();
    setRows(data);
  }

  useEffect(() => {
    const handler = () => {
      loadAttempts();
    };

    window.addEventListener("attempts-updated", handler);

    return () => {
      window.removeEventListener("attempts-updated", handler);
    };
  }, []);
  return (
    <>
      <img
        src={arrow}
        className={`arrow ${isOpen ? "open" : ""}`}
        onClick={() => setIsOpen(v => !v)}
      />
      <div className={`drawer ${isOpen ? "open" : ""}`}>
        <div className="bg0 tableContainer">
          <table className="logTable">
            <thead>
            <tr className="table-header">
              <th>X</th>
              <th>Y</th>
              <th>R</th>
              <th>Result</th>
              <th>Time</th>
              <th>ExecutionTime</th>
            </tr>
            </thead>
            <tbody>
            {rows.length === 0 && (
              <tr>
                <td colSpan="6">Нет данных</td>
              </tr>
            )}

            {rows.map(row => (
              <tr key={row.id} className={row.hit ? "hit" : "miss"}>
                <td>{row.xVal}</td>
                <td>{row.yVal}</td>
                <td>{row.rVal}</td>
                <td>{row.hit ? "Да" : "Нет"}</td>
                <td>{row.time}</td>
                <td>{row.executionTime}</td>
              </tr>
            ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}


// export default function Table(){
//
//   return (
//     <div className="bg log">
//       <div className="tableContainer">
//         <table className="logTable">
//           <thead>
//           <tr className="table-header">
//             <th scope="col">X</th>
//             <th scope="col">Y</th>
//             <th scope="col">R</th>
//             <th scope="col">Result</th>
//             <th scope="col">Time</th>
//             <th scope="col">ExecutionTime</th>
//
//           </tr>
//           </thead>
//           <tbody>
//           {/*{(points.length === 0) && <tr>*/}
//           {/*  <td colSpan="5" id="no-results">Нет результатов</td>*/}
//           {/*</tr>}*/}
//
//           {/*{(points.length > 0) &&*/}
//           {/*  points.map(point => {*/}
//           {/*    return (*/}
//           {/*      <tr key={"tableKey" + point.id} className={point.result ? "hit" : "miss"}>*/}
//           {/*        <td>{point.x}</td>*/}
//           {/*        <td>{point.y}</td>*/}
//           {/*        <td>{point.r}</td>*/}
//           {/*        <td>{point.result ? "Да" : "Нет"}</td>*/}
//           {/*        <td>{point.currenttime}</td>*/}
//           {/*      </tr>*/}
//           {/*    );*/}
//           {/*  })*/}
//           {/*}*/}
//           </tbody>
//         </table>
//       </div>
//     </div>

//   )
// }