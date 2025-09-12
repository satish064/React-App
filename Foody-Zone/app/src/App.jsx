import { useEffect, useState } from "react";
import styled from "styled-components";
import SearchResult from "./components/SearchResult";

const BASE_URL = "http://localhost:9000/";

const App = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [filteredData , setFilterData] = useState(null)
  const [selectedBtn,setSelectedBnt] = useState('all')

  useEffect(() => {
    const fetchFoodData = async () => {
      setLoading(true);
      try {
        const response = await fetch(BASE_URL);

        const json = await response.json();
        setLoading(false);
        setData(json);
        setFilterData(json)
      } catch (error) {
        setError("unable to fetch data");
      }
    };
    fetchFoodData()
  },[]);

  const searchFood = (e) => {
    const searchValue = e.target.value
    
    if(searchValue == ''){
      setFilterData(null)
    }

    const filter = data?.filter((food) => food.name.toLowerCase().includes(searchValue.toLowerCase()))

    setFilterData(filter)
  }

  const filterFood = (type) => {

    if(type === 'all') {
      setFilterData(data)
      setSelectedBnt('all')
      return
    }

    const filter = data?.filter((food) => food.type.toLowerCase().includes(type.toLowerCase()))

    setFilterData(filter)
    setSelectedBnt(type)
  }

  const filterBtns = [
    {
      name: 'All',
      type: 'all',
    },
     {
      name: 'Breakfast',
      type: 'breakfast',
    },
     {
      name: 'Lunch',
      type: 'lunch',
    },
     {
      name: 'Dinner',
      type: 'dinner',
    },
  ];
  
  if (error) return <div>{error}</div>;
  if (loading) return <div>loading...</div>;

  return (
    <Container>
      <TopContainer>
        <div className="logo">
          <img src="/logo.svg" alt="logo" />
        </div>
        <div className="search">
          <input onChange={(e)=>searchFood(e)} type="text" placeholder="Search Food" />
        </div>
      </TopContainer>

      <FilterContainer>
        {
          filterBtns.map((value) =>(
            <Button key={value.name} onClick={()=>filterFood(value.type)}>{value.name}</Button>
          ))
        }
      </FilterContainer>

      <SearchResult data={filteredData}/>
    </Container>
  );
};

export default App;

export const Container = styled.div`
  min-width: 1200px;
  margin: 0 auto;
`;
const TopContainer = styled.section`
  min-height: 140px;
  display: flex;
  justify-content: space-between;
  padding: 16px;
  align-items: center;

  .search {
    input {
      background-color: transparent;
      border: 1px solid red;
      color: white;
      border-radius: 5px;
      height: 40px;
      font-size: 16px;
      padding: 0 10px;
    }
  }
`;
export const Button = styled.button`
  background-color: #ff4343;
  border-radius: 5px;
  padding: 6px 12px;
  border: none;
  color: white;
  cursor: pointer;
  &:hover {
    background-color: #970a0a;
  }
`;
const FilterContainer = styled.section`
  display: flex;
  justify-content: center;
  gap: 12px;
  padding-bottom: 40px;
`;

