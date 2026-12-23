import { codeEffectsApiClient } from '../../api/code-effects-api';
import { useCodeEffects } from '../use-code-effects';

const useQueryMock = jest.fn();

jest.mock( '@elementor/query', () => ( {
	useQuery: ( options: { queryFn: () => Promise< unknown > } ) => {
		useQueryMock( options );
		return { data: undefined, isLoading: false, refetch: jest.fn() };
	},
	useMutation: jest.fn( () => ( { mutate: jest.fn(), mutateAsync: jest.fn(), isPending: false } ) ),
	useQueryClient: jest.fn( () => ( { invalidateQueries: jest.fn() } ) ),
} ) );

jest.mock( '../../api/code-effects-api', () => ( {
	codeEffectsApiClient: {
		all: jest.fn(),
		create: jest.fn(),
		update: jest.fn(),
		delete: jest.fn(),
	},
} ) );

describe( 'useCodeEffects', () => {
	beforeEach( () => {
		jest.clearAllMocks();
	} );

	it( 'reads the list from the wrapped REST response', async () => {
		const entities = [ { id: 'ce-1', name: 'Effect' } ];
		jest.mocked( codeEffectsApiClient.all ).mockResolvedValue( {
			data: { data: entities, meta: {} },
		} as never );

		useCodeEffects( 1 );

		const queryFn = useQueryMock.mock.calls[ 0 ][ 0 ].queryFn;
		await expect( queryFn() ).resolves.toEqual( entities );
	} );
} );