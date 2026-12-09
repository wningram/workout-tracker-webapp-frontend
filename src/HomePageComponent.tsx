import { SECONDS, MINUTES } from "./shared/utils";
import type { Workout, WorkoutSession } from "./shared/models";
import CurrentPlanWidgetComponent from "./widgets/CurrentPlanWidgetComponent";
import TableComponent from "./shared/TableComponent";


const HomePageComponent = () => {
    const testWorkouts: Workout[] = [
        {
            workoutName: 'Ab Machine',
            estimatedDuration: 5 * MINUTES,
            reps: 25,
            sets: 4,
            restTime: 1 * MINUTES
        },
        {
            workoutName: 'Push Ups',
            estimatedDuration: 5 * MINUTES,
            reps: 20,
            sets: 3,
            restTime: 1 * MINUTES
        },
        {
            workoutName: 'Leg Press',
            estimatedDuration: 5 * MINUTES,
            reps: 20,
            sets: 4,
            restTime: 45 * SECONDS
        },
        {
            workoutName: 'Hip Abductors',
            estimatedDuration: 5 * MINUTES,
            reps: 25,
            sets: 3,
            restTime: 30 * SECONDS
        },
    ];

    const testWorkoutSessions: WorkoutSession[] = [
        {
            fatigueLevel: 2,
            location: {
                coordinates: [13.4, 177.5],
                name: "That One Gym"
            },
            sessionDate: new Date().toUTCString()
        },
        {
            fatigueLevel: 2,
            location: {
                coordinates: [13.4, 177.5],
                name: "That Other Gym"
            },
            sessionDate: new Date(Date.now() - 3 * MINUTES * 60 * 24).toUTCString()
        },
    ];

    return (
        <>
            <div className="flex flex-col">
                <div>
                    <h3>Today's Workout</h3>
                    <CurrentPlanWidgetComponent workouts={testWorkouts} />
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