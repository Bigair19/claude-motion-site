/* Tachyon · all content lives here. Edit the launch date, stats, steps and answers in this one file. */
window.T={
brand:'tachyon',
launch:'2027-02-11T14:00:00Z',
launchLabel:'Thursday. Feb 11. Don\'t blink.',
nodes:['Colocation','Equal fiber','Sequencer','Matching','ZK proof','Endpoint'],
why:[
 {n:'200',u:'µs',t:'Trade at the speed of light',d:'Most exchanges run in a shared cloud. Tachyon runs on its own hardware, with low-latency fiber and colocated access built for fast execution.',v:'speed'},
 {n:'1',u:'km',t:'Equal access, equal length',d:'Every participant connects over fiber cut to the same length. The edge comes from better trading, not a shorter cable.',v:'fiber'},
 {n:'15',u:'s',t:'Verifiable by anyone',d:'Sequencing, market data and settlement are published in batches you can check yourself, instead of trusting a black box.',v:'chain'},
 {n:'24/7',u:'',t:'Built for regulated markets',d:'Designed around the next generation of market rules, with transparent settlement and a path to round-the-clock trading.',v:'clock'}],
race:{cloud:40,fast:.2},
steps:[
 ['0.001','Physical colocation','Orders enter through colocated racks where every port sits the same distance from the engine.'],
 ['0.002','Fair sequencing','A neutral clock stamps each order with a precise time before strict first-in, first-out ordering.'],
 ['0.003','Deterministic matching','The engine matches by price, then time, the same way every time, in under 200 microseconds.'],
 ['0.004','ZK-verified state','Every batch is replayed into a proof that checks priority, balances, margin and solvency.'],
 ['0.005','Onchain settlement','Proofs and balances settle onchain every fifteen seconds, open for anyone to verify.']],
faq:[
 ['When does Tachyon launch?','The first markets open on the launch date at the top of this page. Waitlist members get access in the order they joined.'],
 ['Which markets will be available?','Spot and perpetual markets on the most traded pairs at launch, with more added in phases.'],
 ['Who can connect to colocation?','Anyone who meets the onboarding requirements. Every colocation port uses fiber of the same length.'],
 ['Is this financial advice?','No. Tachyon is a venue, not an adviser. Trading digital assets involves risk, including the loss of your funds.']]
};
