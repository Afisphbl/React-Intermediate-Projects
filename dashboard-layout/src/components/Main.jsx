function Main() {
  return (
    <main className="dashboard-content">
      <section className="widget-grid">
        <Widget>
          <h3 className="widget-title">Total Revenue</h3>
          <div className="widget-value">$45,231.89</div>
          <p style={{ color: "rgb(16, 185, 129)", fontSize: "0.875rem" }}>
            +20.1% from last month
          </p>
        </Widget>
        <Widget>
          <h3 className="widget-title">Active Users</h3>
          <div className="widget-value">2,345</div>
          <p style={{ color: "rgb(16, 185, 129)", fontSize: "0.875rem" }}>
            +15% from last week
          </p>
        </Widget>
        <Widget>
          <h3 className="widget-title">New Signups</h3>
          <div className="widget-value">451</div>
          <p style={{ color: "rgba(185, 16, 16, 1)", fontSize: "0.875rem" }}>
            -5% from yesterday
          </p>
        </Widget>
        <Widget>
          <h3 className="widget-title">Bounce Rate</h3>
          <div className="widget-value">24.57%</div>
          <p style={{ color: "rgba(185, 75, 16, 1)", fontSize: "0.875rem" }}>
            0% unchanged
          </p>
        </Widget>
      </section>
    </main>
  );
}

function Widget({ children }) {
  return <div className="widget">{children}</div>;
}

export default Main;
