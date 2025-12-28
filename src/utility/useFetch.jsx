import { faker } from '@faker-js/faker';
import { useEffect, useState } from 'react';

const useFetch = () => {
    const [data, setData] = useState();
  useEffect(() => {
    function createRandomUser() {
      return {
        userId: faker.string.uuid(),
        username: faker.internet.username(),
        avatar: faker.image.avatar(),
      };
    }

    const users = faker.helpers.multiple(createRandomUser, {
      count: 20,
    });

    console.log(users);
    setData(users);
  }, []);
  return { data };
};

export default useFetch;
