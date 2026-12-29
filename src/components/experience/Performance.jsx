import React from "react";
import "./experience.css";

export const Performance = ({ title, items }) => {
  return (
    <div >
      <h3 style={{ textAlign:"left", marginBottom:0}} tabIndex={0} >{title}</h3>

      <table className="service__table">
        <colgroup>
          <col style={{ width: "66.67%" }} />
          <col style={{ width: "33.33%" }} />
        </colgroup>

        <thead>
          <tr>
            <th style={{visibility: "hidden"}} scope="col">Service</th>
            <th style={{visibility: "hidden"}} scope="col">Estimate</th>
          </tr>
        </thead>

        <tbody>
          {items.map((item, index) => (
            <tr key={index}>
              <td>{item.service}</td>
              <td>${item.estimate.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
