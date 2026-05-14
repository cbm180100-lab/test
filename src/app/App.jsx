// import { lazy, Suspense } from 'react'
// import { useLocation } from './hooks/useClient'
// import { TranslationProvider } from './contexts/TranslationProvider'
// import { DEFAULT_THEME, ThemeProvider } from '@zendeskgarden/react-theming'
//
// const TicketSideBar = lazy(() => import('./locations/TicketSideBar'))
// const Modal = lazy(() => import('./locations/Modal'))
//
// const LOCATIONS = {
//   ticket_sidebar: TicketSideBar,
//   modal: Modal,
//   default: () => null
// }
//
// function App() {
//   const location = useLocation()
//   const Location = LOCATIONS[location] || LOCATIONS.default
//
//   return (
//     <ThemeProvider theme={{ ...DEFAULT_THEME }}>
//       <TranslationProvider>
//         <Suspense fallback={<span>Loading...</span>}>
//           <Location />
//         </Suspense>
//       </TranslationProvider>
//     </ThemeProvider>
//   )
// }
//
// export default App
import React, { useEffect, useState } from "react";

function App() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // ZAFClient 초기화
        const client = window.ZAFClient.init();

        // Zendesk API 호출
        const response = await client.request({
          url: "/api/v2/tickets.json", // Zendesk API 경로
          type: "GET",
        });

        // 응답 데이터 설정
        setTickets(response.tickets);
      } catch (err) {
        setError("티켓 데이터를 가져오는데 실패했습니다.");
        console.error("데이터 가져오기 실패:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div>
      <h1>Zendesk Tickets</h1>
      {loading && <p>Loading tickets...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
      {!loading && tickets.length > 0 ? (
        <ul>
          {tickets.map((ticket) => (
            <li key={ticket.id}>
              <h2>{ticket.subject}</h2>
              <p>{ticket.description}</p>
              <p>-------------</p>
            </li>
          ))}
        </ul>
      ) : (
        !loading && <p>No tickets available.</p>
      )}
    </div>
  );
}

export default App;