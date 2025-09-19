import { useEffect, useState } from "react";
export function InfiniteScroll() {
    const [items, setItems] = useState(Array.from({ length: 20 }));
    const [isLoading, setIsLoading] = useState(false);
  
    useEffect(() => {
      const handleScroll = () => {
        if (
          window.innerHeight + document.documentElement.scrollTop + 100 >=
          document.documentElement.offsetHeight
        ) {
          loadMore();
        }
      };
  
      window.addEventListener("scroll", handleScroll);
      return () => window.removeEventListener("scroll", handleScroll);
    }, []);
  
    const loadMore = () => {
      if (isLoading) return;
      setIsLoading(true);
  
      setTimeout(() => {
        setItems((prev) => [...prev, ...Array.from({ length: 20 })]);
        setIsLoading(false);
      }, 1500); // fake loading delay
    };
  
    return (
      <div>
        {items.map((_, index) => (
          <div key={index} style={{ height: 100, border: "1px solid black", margin: 10 }}>
            Item {index + 1}
          </div>
        ))}
        {isLoading && <p>Loading more...</p>}
      </div>
    );
  }