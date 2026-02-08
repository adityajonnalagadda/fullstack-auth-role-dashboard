export default function Dashboard({ token }) {
  const getData = async () => {
    const res = await fetch("http://127.0.0.1:8000/dashboard", {
      headers: { Authorization: `Bearer ${token}` }
    });
    alert(JSON.stringify(await res.json()));
  };

  return <button onClick={getData}>Open Dashboard</button>;
}
