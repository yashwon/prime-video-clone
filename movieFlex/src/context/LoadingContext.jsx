// import { createContext, useContext, useState } from "react";

// const LoadingContext = createContext();

// export const LoadingProvider = ({ children }) => {
//     const [count, setCount] = useState(0);

//     const startLoading = () => setCount(c => c + 1);
//     const stopLoading = () => setCount(c => Math.max(c - 1, 0));

//     return (
//         <LoadingContext.Provider value={{
//             loading: count > 0,
//             startLoading,
//             stopLoading
//         }}>
//             {children}
//         </LoadingContext.Provider>
//     );
// };

// export const useLoading = () => useContext(LoadingContext);
