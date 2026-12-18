import { Spot } from "./Spot";
import { Vehicle } from "./Vehicle";

export class Floor {
    // constructor:
    // floor id, collection to hold available spots
    constructor(
        public readonly floorId: string,
        private readonly spots: Spot[]
    ) { }

    // methods
    // isFull() Try .every() or .some() methods, loop through spots
    isFull(): boolean {
        return !this.spots.some((spot) => spot.isAvailable())
    }
    // findAvailableSpots()
    findAvailableSpot(vehicle: Vehicle): Spot | null {
        // find a spot from our available spots where spot.canFit(vehicle) and spot.isAvailable()
        // are both true

        // for spot in spots, return a spot where where spot.canFit(vehicle) and spot.isAvailable()
        // are both true
        for (const spot of this.spots) {
            if (spot.canFit(vehicle) && spot.isAvailable()) return spot;
        }
        return null;
    }

    availableCount(): number {
        return this.spots.filter(spot => spot.isAvailable()).length;
    }


}