import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'

const WishList = ({ location }) => {
    const [locations, setLocations] = useState([])
    const [error, setError] = useState('')
    const [val, setVal] = useState('')
    useEffect(() => {
        setLocations(location)
    }, [location])
    const addLocation = (locationVal) => {
        if (locations.includes(locationVal)) {
            setError("duplicates present")
            return


        }
        let loc = locationVal.trim()
        setLocations(prev => [...prev, locationVal])
    }
    const removeLocation = (locationval) => {
        if (!locations.includes(locationval)) {
            setError("locations is not present")
        }
        setLocations((prev) => prev.filter((val) => val !== locationval))

    }
    useEffect(() => {
        if (!error) return;

        const timer = setTimeout(() => {
            setError('');
        }, 5000);

        return () => clearTimeout(timer);
    }, [error]);

    return (
        <div>
            <ul>
                {locations.map((value) => (
                    <li key={value}>{value}</li>
                ))}
            </ul>

            <input type='text'
                placeholder='enter the value'
                value={val}
                onChange={(e) => setVal(e.target.value)}
            />
            <button onClick={() => addLocation(val)}>add</button>
            <button onClick={() => removeLocation(val)}>remove</button>
            <p>{error}</p>



        </div>
    )
}

export default WishList
