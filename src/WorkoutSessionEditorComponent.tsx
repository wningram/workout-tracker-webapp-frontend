import { useEffect, useState } from "react";
import type { Workout } from "./shared/models";
import TableComponent from "./shared/TableComponent";
import { MINUTES, SECONDS } from "./shared/utils";
import api from "./shared/api";
import ErrorBlockComponent from "./shared/ErrorBlockComponent";
import WorkoutEditorWidgetComponent from "./widgets/WorkoutEditorWidgetComponent";


const WorkoutSessionEditorComponent = () => {
    const [workouts, setWorkouts] = useState<Workout[] | null>(null);

    const loadWorkouts = () => {
        api.get<Workout[]>('/workout/today').then((resp) => {
            setWorkouts(resp.data);
        }, (reason) => {
            alert(`Unable to retrieve workouts: ${reason}`);
        });
    };

    useEffect(() => {
        loadWorkouts();
    }, []);

    const workoutsToTable = (workouts: Workout[]) => {
        return {
            columns: [
                { text: 'Workout', widthCss: 'wx-auto lg:wx-min-40' },
                { text: 'Reps', widthCss: 'wx-auto' },
                { text: 'Sets', widthCss: 'wx-auto' },
                { text: 'Rest', widthCss: 'wx-auto' },
                { text: 'Estimated Duration', widthCss: 'wx-auto lg:wx-min-40' },

            ],
            rowData: workouts.map((val) => {
                return [val.workoutName, val.reps, val.sets, val.restTime / MINUTES, val.estimatedDuration / MINUTES];
            })
        };
    };

    return (
        <>
            <div>
                <h3>Today</h3>
                <div id="todays-workouts" className="flex flex-col">
                    {
                        workouts !== null ? (
                            <TableComponent
                                {...workoutsToTable(workouts)}
                                rowClickedCallback={() => null}
                            />
                        ) : <ErrorBlockComponent />
                    }
                </div>
            </div>
            <div id="stored-workouts" className="flex lg:flex-row">
                <div className="w-screen">
                    <h3>Stored Workouts</h3>
                    <div className="flex flex-col">
                        <div className="mx-4 py-2 bg-accent-bg border-border border-2 rounded-md">Workout 1</div>
                    </div>
                </div>
                <div className="w-screen">
                    <h3 >Stats</h3>
                    <div className="grid grid-cols-2">
                        <div>Stat 1</div>
                        <div>Stat 2</div>
                    </div>
                </div>
            </div>
            <div>
                <WorkoutEditorWidgetComponent />
            </div>
        </>
    )
};

export default WorkoutSessionEditorComponent;