import { SECONDS, MINUTES } from "./shared/utils";
import type { Workout, WorkoutSession } from "./shared/models";
import CurrentPlanWidgetComponent from "./widgets/CurrentPlanWidgetComponent";
import TableComponent from "./shared/TableComponent";
import api from "./shared/api";
import { useEffect, useState } from "react";


const HomePageComponent = () => {
    const [todaysWorkouts, setTodaysWorkouts] = useState<Workout[] | null>(null);
    const [workoutHistory, setWorkoutHistory] = useState<WorkoutSession[] | null>(null);

    const loadTodaysWorkout = () => {
        api.get<Workout[]>('/workout/today').then((resp) => {
            setTodaysWorkouts(resp.data);
        }, (reason) => {
            alert(`Error loading todays plan: ${reason}`);
        });
    };

    const loadWorkoutHistory = () => {
        api.get<WorkoutSession[]>('/workout/history').then((resp) => {
            setWorkoutHistory(resp.data);
        }, (reason) => {
            alert(`Error loading workout history: ${reason}`);
        });
    };

    useEffect(() => {
        loadTodaysWorkout();
    }, []);

    return (
        <>
            <div className="flex flex-col">
                <div>
                    <h3>Today's Workout</h3>
                    {
                        todaysWorkouts !== null ? <CurrentPlanWidgetComponent workouts={todaysWorkouts} /> : (
                            <div className="bg-yellow-200 py-4">
                                <h4 className="text-error">Error Loading Workouts.</h4>
                            </div>
                        )
                    }
                </div>
                <div className="flex lg:flex-row flex-col">
                    <div className="flex-1 mx-2">
                        <h3>This Week's Sessions</h3>
                    </div>
                    <div className="flex-1 mx-2">
                        <h3>Workout History</h3>
                        <TableComponent columns={[
                            {
                                text: 'location',
                                widthCss: 'w-auto min-w-40'
                            },
                            {
                                text: 'Date',
                                widthCss: 'w-120'
                            },
                            {
                                text: 'Fatigue',
                                widthCss: 'w-40'
                            },
                        ]} rowData={
                            testWorkoutSessions.map((val) => { return [val.location.name, val.sessionDate, val.fatigueLevel.toString()] })
                        } rowClickedCallback={(ndx, row) => { alert(`You clicked row number: ${ndx}`); }} />
                    </div>
                </div>
                <div>
                    <div>
                        <h3>Workout Stats</h3>
                    </div>
                </div>
            </div>
        </>
    )
};

export default HomePageComponent;