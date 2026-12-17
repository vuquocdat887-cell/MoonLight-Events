import "./Download.css";

export default function Download({ download }) {
  return (
    <div>
      <h3 className="down-title">Tải nhiều nhất:</h3>

      <div className="down-box">
        {download.slice(0, 10).map((d) => (
          <div className="down-card" key={d.id}>
            <img
              src={`http://localhost/${d.img}`}
              alt={d.name}
              className="down-img"
            />

            <div className="down-infor">
              <div>
                <b>Tổng lượt download:{d.totalDown}</b>
              </div>
              <h3>{d.name}</h3>
              <p>{d.description}</p>
            </div>
          </div>
        ))}
      </div>
      
    </div>
  );
}
