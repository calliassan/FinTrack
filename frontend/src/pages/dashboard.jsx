import { useEffect, useState } from "react";
import api from "../serviceapi/axiosapi";

export function Dashboard() {
  const [datas, setdatas] = useState(null);
  const [Error, setError] = useState("");
  const fetchdata = async () => {
    try {
      const res = await api.get("/dashboard/getdashboard");
      setdatas(res.data.data);
    } catch (error) {
      setError(error.response.data.message);
    }
  };
  useEffect(() => {
    fetchdata();
  }, []);
  if (!datas) {
    return <>Loading...</>;
  }
  return (
    <>
      <h1>Dashboard</h1>
      {Error}
      <div>
        <h2>Summary</h2>
        <p>{datas.totalexpense}</p>
      </div>
      <div>
        <h2>Category wise</h2>
        {datas.catagoryBreakdown.map((cat) => (
          <div key={cat._id}>{cat.total}</div>
        ))}
      </div>
      <div>
        <h2>Transactions</h2>
        {datas.recentTransactions.map((tra) => (
          <div key={tra._id}>
            <p>{tra.title}</p>
            <p>{tra.category}</p>
            <p>{tra.amount}</p>
          </div>
        ))}
      </div>
    </>
  );
}
