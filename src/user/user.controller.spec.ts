import { Test, TestingModule } from '@nestjs/testing';
import { UserController } from './user.controller';
import { UserService } from './user.service';
import { User } from './user.entity';

describe('UserController', () => {
  let controller: UserController;
  let userService: jest.Mocked<UserService>;

  const mockUserService = (): jest.Mocked<UserService> =>
    ({
      create: jest.fn(),
      findOne: jest.fn(),
      findAll: jest.fn(),
      update: jest.fn(),
      remove: jest.fn(),
    }) as unknown as jest.Mocked<UserService>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UserController],
      providers: [
        {
          provide: UserService,
          useValue: mockUserService(),
        },
      ],
    }).compile();

    controller = module.get<UserController>(UserController);
    userService = module.get(UserService);
  });

  it('should delegate create to userService', async () => {
    const dto = { name: 'John Doe', email: 'john@example.com' };
    const createdUser: User = { id: '1', ...dto };
    userService.create.mockResolvedValue(createdUser);

    const result = await controller.create(dto);

    expect(userService.create).toHaveBeenCalledWith(dto);
    expect(result).toEqual(createdUser);
  });

  it('should delegate findOne to userService', async () => {
    const user: User = { id: '1', name: 'John Doe', email: 'john@example.com' };
    userService.findOne.mockResolvedValue(user);

    const result = await controller.findOne('1');

    expect(userService.findOne).toHaveBeenCalledWith('1');
    expect(result).toEqual(user);
  });

  it('should delegate findAll to userService', async () => {
    const users: User[] = [
      { id: '1', name: 'John Doe', email: 'john@example.com' },
      { id: '2', name: 'Jane Doe', email: 'jane@example.com' },
    ];
    userService.findAll.mockResolvedValue(users);

    const result = await controller.findAll();

    expect(userService.findAll).toHaveBeenCalled();
    expect(result).toEqual(users);
  });

  it('should delegate update to userService', async () => {
    const dto = { name: 'Updated Name' };

    await controller.update('1', dto);

    expect(userService.update).toHaveBeenCalledWith('1', dto);
  });

  it('should delegate remove to userService', async () => {
    await controller.remove('1');

    expect(userService.remove).toHaveBeenCalledWith('1');
  });
});
