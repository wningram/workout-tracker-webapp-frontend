import './shared/utils';
import type { Workout, WorkoutSession } from "./shared/models";
import CurrentPlanWidgetComponent from "./widgets/CurrentPlanWidgetComponent";
import TableComponent from "./shared/TableComponent";
import api from "./shared/api";
import { useEffect, useState } from "react";


const HomePageComponent = () => {
    const [todaysWorkouts, setTodaysWorkouts] = useState<Workout[] | null>(null);
    const [workoutHistory, setWorkoutHistory] = useState<WorkoutSession[] | null>(null);
    const [weeksSessions, setWeeksSessions] = useState<WorkoutSession[] | null>(null);
    const [workoutStats, setWorkoutStats] = useState<any | null>(null);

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

    const loadWeeksSessions = () => {
        api.get<WorkoutSession[]>('/workout/history', {
            params: {
                durationDays: 7
            }
        }).then((resp) => {
            setWeeksSessions(resp.data);
        }, (reason) => {
            alert(`Error loading this weeks sessions: ${reason}`);
        });
    };

    const loadWorkoutStats = () => {
        api.get<WorkoutSession[]>('/workout/history').then((resp) => {
            setWorkoutStats(resp.data);
        }, (reason) => {
            // TODO Need to design endpoint
            // alert(`Error loading workout history: ${reason}`);
        });
    };

    useEffect(() => {
        loadTodaysWorkout();
        loadWorkoutHistory();
        loadWeeksSessions();
        loadWorkoutStats();
    }, []);

    const loadingErrorElement = (
        <div className="bg-yellow-200 py-4">
            <h4 className="text-error">Data Unavailable</h4>
        </div>
    );

    return (
        <>
            <div className="flex flex-col">
                <div>
                    <h3>Today's Workout</h3>
                    {
                        todaysWorkouts !== null ? <CurrentPlanWidgetComponent workouts={todaysWorkouts} /> : loadingErrorElement
                    }
                </div>
                <div className="flex lg:flex-row flex-col">
                    <div className="flex-1 mx-2">
                        <h3>This Week's Sessions</h3>
                        {
                            weeksSessions !== null ? (
                                <TableComponent columns={[
                                    {
                                        text: 'Location',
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
                                    weeksSessions.map((val) => { return [val.location.name, val.sessionDate, val.fatigueLevel.toString()] })
                                } rowClickedCallback={(ndx, row) => { alert(`You clicked row number: ${ndx}`); }} />
                            ) : (
                                loadingErrorElement
                            )
                        }
                    </div>
                    <div className="flex-1 mx-2">
                        <h3>Workout History</h3>
                        {
                            workoutHistory !== null ? (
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
                                    workoutHistory.map((val) => { return [val.location.name, val.sessionDate, val.fatigueLevel.toString()] })
                                } rowClickedCallback={(ndx, row) => { alert(`You clicked row number: ${ndx}`); }} />
                            ) : (
                                loadingErrorElement
                            )
                        }
                    </div>
                </div>
                <div>
                    <div>
                        <h3>Workout Stats</h3>
                        {loadingErrorElement}
                        {/* TODO: Need to design endpoint */}
                        {/* {
                            workoutStats !== null ? (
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
                                    workoutStats.map
                                } rowClickedCallback={(ndx, row) => { alert(`You clicked row number: ${ndx}`); }} />
                            ) : (
                                loadingErrorElement
                            )
                        } */}
                    </div>
                </div>
            </div>
        </>
    )
};

export default HomePageComponent;