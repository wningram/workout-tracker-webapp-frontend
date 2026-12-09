import type { Workout } from "../shared/models";
import WorkoutListItemComponent from "./WorkoutListItemComponent";


interface CurrentPlanWidgetComponentProps {
    workouts: Workout[];
}

const CurrentPlanWidgetComponent = (props: CurrentPlanWidgetComponentProps) => {
    return (
        <>
            <div className="flex flex-col flex-1 bg-surface">
                <table>
                    <colgroup>
                        <col className="w-auto" />
                        <col className="w-16" />
                        <col className="w-16" />
                        <col className="w-32" />
                        <col className="w-64" />
                    </colgroup>
                    <thead>
                        <tr>
                            <th scope="col">Name</th>
                            <th scope="col">Reps</th>
                            <th scope="col">Sets</th>
                            <th scope="col">Rest</th>
                            <th scope="col">Duration</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            props.workouts.map((val, ndx) => {
                                return <WorkoutListItemComponent key={ndx} workout={val} />
                            })
                        }
                    </tbody>
                </table>
            </div>
        </>
    );
};

export default CurrentPlanWidgetComponent;