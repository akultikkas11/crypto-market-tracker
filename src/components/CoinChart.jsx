import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { CoinHistoricalData } from '../api/CoinHistoricalData';
import { CircularProgress, Box, Typography } from '@mui/material';
import { Line } from 'react-chartjs-2';
import Button from './Button'

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

const CoinChart = () => {
    const charDays = [
        {
            label: "24 hours",
            value: 1,
        },

        {
            label: "1 Month",
            value: 30,
        },

        {
            label: "3 Months",
            value: 90,
        },

        {
            label: "1 Year",
            value: 365,
        },
    ]

    const [historicalData, setHistoricalData] = useState(null);
    const [days, setDays] = useState(1);
    const currency = useSelector((state)=>state.currency.currency);
    const { id } = useParams();

    const fetchHistoricalData = async ()=>{
        // const options = {method: 'GET', headers: {'x-cg-demo-api-key': import.meta.env.VITE_COIN_GECKO_API_KEY}};

        try {
            const response = await fetch(CoinHistoricalData(id, currency, days));
            const data = await response.json();
            setHistoricalData(data.prices);
        }
        catch(error) {
            console.error("Error");
        }
    }

    useEffect(()=>{
        fetchHistoricalData()
    }, [id, days, currency]);

    if(!historicalData) {
        return (
        <Box className='flex flex-col justify-center items-center gap-y-2'>
            <CircularProgress 
                sx ={{color: "gold"}}
                size={150}
                thickness={1}
            />

            <Typography sx={{color: "gold"}}>
                Loading Chart Historical Data
            </Typography>
        </Box>
        )
    }

    else {
        return (
            <>
                <Line 
                    data={{
                        labels: historicalData.map((coinData)=>{
                            let date = new Date(coinData[0]);
                            let time = date.getHours() > 12 ?
                                        `${date.getHours()-12}:${date.getMinutes()}` : 
                                        `${date.getHours()}:${date.getMinutes()}`;
                            
                            return (days===1 ? time : date.toLocaleDateString());
                        }),

                        datasets: [
                            {
                                data: historicalData.map((coinData)=>{
                                    return coinData[1];
                                }),
                                label: `Price (Past ${days} days) in ${currency}`,
                                borderColor: "gold",
                            }
                        ]
                    }}

                    options={{
                        elements: {
                            point: {
                                radius: 0,
                            },
                        },
                    }}
                />

                <Box sx={{
                    display: "flex",
                    flexDirection: "row",
                    gap: 4,
                    width: "100%",
                    justifyContent: "space-around",
                    // border: "1px dashed yellow",
                    marginTop: 1,
                }}>
                    {charDays.map((day)=>(
                        <Button key={day.value} 
                            onClick={()=>setDays(day.value)}
                            selected = {day.value === days}
                        >
                            {day.label}
                        </Button>
                     ))}
                </Box>
            </>
        )
    }
}

export default CoinChart