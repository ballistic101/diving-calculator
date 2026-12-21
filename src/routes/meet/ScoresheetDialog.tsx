import { useState } from 'react';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import HorizontalScrollTable from '../../components/HorizontalScrollTable';
import { DiveTypes } from '../../constants/DiveTypes';
import { MAX_MEET_ROUNDS, NO_DIVE } from '../../models/RegularMeet';
import type { MeetDiver } from '../../models/RegularMeet';
import { calculateDiverTotals, calculateJudgeScoreSum } from '../../utils/regularMeetCalculations';
import './ScoresheetDialog.css';

interface ScoresheetDialogProps {
    divers: MeetDiver[];
    initialDiverId: string;
    onClose: () => void;
}

function ScoresheetDialog({ divers, initialDiverId, onClose }: ScoresheetDialogProps) {
    const [selectedDiverId, setSelectedDiverId] = useState(initialDiverId);
    const selectedDiver = divers.find(({ id }) => id === selectedDiverId) ?? divers[0];

    if (!selectedDiver) {
        return null;
    }

    const totals = calculateDiverTotals(selectedDiver);

    return (
        <Dialog open onClose={onClose} fullWidth maxWidth="md">
            <DialogTitle>Scoresheet</DialogTitle>
            <DialogContent>
                <label className="scoresheet__diver-select">
                    Diver
                    <select
                        value={selectedDiver.id}
                        onChange={(event) => setSelectedDiverId(event.target.value)}
                    >
                        {divers.map((diver) => (
                            <option key={diver.id} value={diver.id}>{diver.name}</option>
                        ))}
                    </select>
                </label>
                <p className="scoresheet__affiliation">
                    {selectedDiver.isHome ? 'Home team' : 'Away team'}
                </p>
                <HorizontalScrollTable
                    ariaLabel="Scoresheet"
                    className="scoresheet__table-wrap"
                >
                    <table className="scoresheet__table">
                        <thead>
                            <tr>
                                <th scope="col">Round</th>
                                <th scope="col">Dive</th>
                                <th scope="col">DD</th>
                                <th scope="col">Score 1</th>
                                <th scope="col">Score 2</th>
                                <th scope="col">Score 3</th>
                                <th scope="col">Sum</th>
                                <th scope="col">Points</th>
                                <th scope="col">Total</th>
                            </tr>
                        </thead>
                        <tbody>
                            {Array.from({ length: MAX_MEET_ROUNDS }, (_, roundIndex) => {
                                const dive = selectedDiver.schedule[roundIndex] ?? null;
                                const totalsForRound = totals[roundIndex];
                                const catalogDive = dive && dive !== NO_DIVE && dive.catalogKey
                                    ? DiveTypes[dive.catalogKey]
                                    : null;

                                return (
                                    <tr key={roundIndex}>
                                        <th scope="row">{roundIndex + 1}</th>
                                        {dive === NO_DIVE ? (
                                            <>
                                                <td>No dive</td>
                                                <td>-</td>
                                                <td>-</td>
                                                <td>-</td>
                                                <td>-</td>
                                                <td>-</td>
                                                <td>-</td>
                                                <td>-</td>
                                            </>
                                        ) : dive ? (
                                            <>
                                                <td>
                                                    {catalogDive
                                                        ? `${dive.catalogKey?.toUpperCase()} · ${catalogDive.name}`
                                                        : 'Manual dive'}
                                                </td>
                                                <td>{dive.difficulty.toFixed(1)}</td>
                                                {dive.judgeScores.map((score, index) => (
                                                    <td key={index}>{score.toFixed(1)}</td>
                                                ))}
                                                <td>{calculateJudgeScoreSum(dive).toFixed(1)}</td>
                                                <td>{(totalsForRound?.points ?? 0).toFixed(2)}</td>
                                                <td>{(totalsForRound?.cumulativeTotal ?? 0).toFixed(2)}</td>
                                            </>
                                        ) : (
                                            <td className="scoresheet__empty" colSpan={8}>No dive</td>
                                        )}
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </HorizontalScrollTable>
            </DialogContent>
            <DialogActions>
                <Button onClick={onClose}>Close</Button>
            </DialogActions>
        </Dialog>
    );
}

export default ScoresheetDialog;